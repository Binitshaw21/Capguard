#!/usr/bin/env node
const { spawn } = require('child_process');

console.log("=============================================================");
console.log("🚀 BOOTSTRAPPING CAPGUARD ZERO-TRUST PROXY (CLOUD RUNTIME)...");
console.log("=============================================================");

const child = spawn('npx', ['tsx', 'server.ts'], {
  stdio: 'inherit',
  shell: true
});

child.on('close', (code) => {
  process.exit(code || 0);
});
