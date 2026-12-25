#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BLOCKCHAIN_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
OUTPUT_DIR="${BLOCKCHAIN_DIR}/network-files"

echo "Generating QBFT network files into ${OUTPUT_DIR} ..."

if [[ -d "${OUTPUT_DIR}" ]]; then
  echo "Removing existing ${OUTPUT_DIR} ..."
  rm -rf "${OUTPUT_DIR}"
fi

docker run --rm \
  -v "${BLOCKCHAIN_DIR}:/data" \
  --entrypoint /bin/sh \
  hyperledger/besu:25.7.0 \
  -c 'besu operator generate-blockchain-config \
    --config-file=/data/config/networkConfig.json \
    --to=/data/network-files \
    --private-key-file-name=key'

cp "${OUTPUT_DIR}/genesis.json" "${BLOCKCHAIN_DIR}/genesis.json"
cp "${OUTPUT_DIR}/genesis.json" "${BLOCKCHAIN_DIR}/config/genesis.json"

echo "Network files generated."
echo "Run ./scripts/setup-nodes.sh next."
