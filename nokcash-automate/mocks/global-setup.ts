import { FullConfig } from '@playwright/test';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

export default async function globalSetup(config: FullConfig) {
  const logPath = path.resolve('mocks', 'mock.log');
  const out = fs.openSync(logPath, 'a');
  const err = fs.openSync(logPath, 'a');
  const child = spawn('node', ['mocks/server.js'], {
    stdio: ['ignore', out, err],
    env: { ...process.env, MOCK_PORT: '4001' }
  });
  // store pid
  fs.writeFileSync(path.resolve('mocks', 'mock.pid'), String(child.pid));
  // small wait to ensure server is up
  await new Promise(r => setTimeout(r, 500));
}
