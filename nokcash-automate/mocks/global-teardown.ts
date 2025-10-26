import fs from 'fs';
import path from 'path';

export default async function globalTeardown() {
  try {
    const pidPath = path.resolve('mocks', 'mock.pid');
    if (fs.existsSync(pidPath)) {
      const pid = Number(fs.readFileSync(pidPath, 'utf-8'));
      process.kill(pid, 'SIGTERM');
      fs.unlinkSync(pidPath);
    }
  } catch (e) {
    // ignore
  }
}
