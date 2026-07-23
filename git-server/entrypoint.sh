#!/bin/sh
set -e

mkdir -p /etc/ssh/keys
for t in rsa ed25519; do
  key="/etc/ssh/keys/ssh_host_${t}_key"
  if [ ! -f "$key" ]; then
    ssh-keygen -t "$t" -f "$key" -N "" -q
  fi
done

mkdir -p /home/git/.ssh
if [ -f /config/authorized_keys ]; then
  cp /config/authorized_keys /home/git/.ssh/authorized_keys
else
  touch /home/git/.ssh/authorized_keys
fi
chown -R git:git /home/git/.ssh
chmod 700 /home/git/.ssh
chmod 600 /home/git/.ssh/authorized_keys

exec /usr/sbin/sshd -D -e -f /etc/ssh/sshd_config
