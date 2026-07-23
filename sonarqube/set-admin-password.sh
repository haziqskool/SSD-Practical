#!/bin/sh
set -e

echo "Waiting for SonarQube to become available..."
until curl -s http://sonarqube:9000/api/system/status | grep -q '"status":"UP"'; do
  echo "SonarQube still starting..."
  sleep 5
done

already_set=$(curl -s -u "admin:${SONARQUBE_ADMIN_PASSWORD}" http://sonarqube:9000/api/authentication/validate)
if echo "$already_set" | grep -q '"valid":true'; then
  echo "Admin password already set to the target value, nothing to do."
  exit 0
fi

echo "Setting admin password..."
code=$(curl -s -o /dev/null -w "%{http_code}" -u admin:admin -X POST \
  --data-urlencode "login=admin" \
  --data-urlencode "previousPassword=admin" \
  --data-urlencode "password=${SONARQUBE_ADMIN_PASSWORD}" \
  "http://sonarqube:9000/api/users/change_password")

if [ "$code" = "200" ] || [ "$code" = "204" ]; then
  echo "Admin password set (HTTP $code)."
else
  echo "Failed to set admin password (HTTP $code). It may already have been changed to something other than the default or the target."
  exit 1
fi
