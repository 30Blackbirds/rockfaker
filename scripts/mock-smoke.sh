#!/usr/bin/env bash
# Starts the Etude Mockoon environment, checks that JWKS answers 200, then stops it again.
set -euo pipefail

PORT=4010
URL="http://localhost:${PORT}/.well-known/jwks.json"

bunx mockoon-cli start --data mockoon/etude.json --port "${PORT}" >/tmp/mockoon-smoke.log 2>&1 &
MOCK_PID=$!
trap 'kill "${MOCK_PID}" 2>/dev/null || true; pkill -f "mockoon-cli start --data mockoon/etude.json" || true' EXIT

for _ in $(seq 1 60); do
  status=$(curl -s -o /dev/null -w '%{http_code}' "${URL}" || true)
  if [ "${status}" = "200" ]; then
    echo "mock smoke OK (${URL} -> 200)"
    exit 0
  fi
  sleep 1
done

echo "mock smoke failed: ${URL} did not return 200" >&2
cat /tmp/mockoon-smoke.log >&2 || true
exit 1
