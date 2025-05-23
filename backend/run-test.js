import { exec } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const fileArg = process.argv[2];

if (!fileArg) {
  console.error('Please provide a test name, e.g. npm run test:one artists');
  process.exit(1);
}

const testFilePath = `${__dirname}/src/tests/${fileArg}.test.js`;

exec(`npx mocha "${testFilePath}"`, (err, stdout, stderr) => {
  if (stdout) console.log(stdout);
  if (stderr) console.error(stderr);
  if (err) process.exit(err.code);
});
