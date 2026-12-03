// Human Gate — Stops pipeline, asks for approval. 15 lines. That's it.
import readline from 'readline';

export async function askApproval(step: string): Promise<boolean> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(`\n APPROVAL NEEDED: ${step} — Approve? (y/n): `, (ans) => {
      rl.close();
      resolve(ans.toLowerCase() === 'y');
    });
  });
}