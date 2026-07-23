#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
KEY_DIR="$ROOT/git-server/client_key"
mkdir -p "$KEY_DIR"

if [ ! -f "$KEY_DIR/id_ed25519" ]; then
  ssh-keygen -t ed25519 -f "$KEY_DIR/id_ed25519" -N "" -C "ssd-practical-client"
fi

cp "$KEY_DIR/id_ed25519.pub" "$ROOT/git-server/authorized_keys"

echo "Client private key: $KEY_DIR/id_ed25519"
echo "Public key installed to git-server/authorized_keys"
