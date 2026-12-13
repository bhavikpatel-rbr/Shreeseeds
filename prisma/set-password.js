// Set a new password for an admin user.
//
//   npm run admin:password
//
// Asks for the email (default: SUPERADMIN_EMAIL) and the new password twice.
// The password is typed hidden and only its bcrypt hash is stored.
import readline from 'node:readline';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const MIN_LENGTH = 8;
const prisma = new PrismaClient();

// When input is piped (not a terminal), read answers line by line.
const pipedLines = process.stdin.isTTY ? null : (async function* () {
  const rl = readline.createInterface({ input: process.stdin });
  for await (const line of rl) yield line;
})();

async function ask(question, { hidden = false } = {}) {
  if (pipedLines) {
    process.stdout.write(question + (hidden ? '\n' : ''));
    const { value } = await pipedLines.next();
    if (!hidden) process.stdout.write((value ?? '') + '\n');
    return (value ?? '').replace(/\r$/, '');
  }

  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      // Print the question, then hide everything the user types.
      rl._writeToOutput = (s) => {
        if (s.includes(question)) rl.output.write(question);
        else if (s === '\r\n' || s === '\n') rl.output.write('\n');
      };
    }
    rl.question(question, (answer) => {
      rl.close();
      if (hidden) process.stdout.write('\n');
      resolve(answer);
    });
  });
}

function problem(password) {
  if (password.length < MIN_LENGTH) return `Use at least ${MIN_LENGTH} characters.`;
  if (password.length > 72) return 'Use at most 72 characters.';
  if (/^\s|\s$/.test(password)) return 'The password cannot start or end with a space.';
  return null;
}

async function main() {
  console.log('\nShree Seeds admin — set a new password\n');
  const fallback = process.env.SUPERADMIN_EMAIL || '';
  const email = ((await ask(`Email${fallback ? ` [${fallback}]` : ''}: `)).trim() || fallback).toLowerCase();
  if (!email) throw new Error('Please enter an email.');

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error(`No admin user with the email ${email}.`);

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const password = await ask('New password (hidden): ', { hidden: true });
    const issue = problem(password);
    if (issue) { console.log(`✗ ${issue}\n`); continue; }
    const again = await ask('Type it again: ', { hidden: true });
    if (again !== password) { console.log('✗ The two passwords do not match.\n'); continue; }

    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: await bcrypt.hash(password, 12), active: true },
    });
    console.log(`\n✓ Password changed for ${user.name} (${email}).`);
    console.log('  Use it on /admin/login. Sessions already open stay logged in until they expire or log out.');
    console.log('  Note: SUPERADMIN_PASSWORD in .env.local is NOT updated and is no longer the login password.\n');
    return;
  }
  throw new Error('Too many attempts. Nothing was changed.');
}

main()
  .catch((e) => {
    console.error(`\n✗ ${e.message}\n`);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
