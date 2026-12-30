#!/bin/bash
set -e

echo "=== npm install ==="
npm install

echo "=== npm run lint ==="
npm run lint

echo "=== npm test ==="
npm test

echo "=== npm run build ==="
npm run build

echo "=== Verification Complete ==="
