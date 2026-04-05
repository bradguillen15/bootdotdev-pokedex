import { State } from './state.js';

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .split(/\s+/)
    .filter(word => word.length > 0)
    .map(word => word.toLowerCase());
}

export async function startREPL(state: State): Promise<void> {
  const { rl, commands } = state;

  rl.prompt();

  for await (const line of rl) {
    const words = cleanInput(line);

    if (words.length === 0) {
      rl.prompt();
      continue;
    }

    const commandName = words[0];
    const args = words.slice(1);
    const command = commands[commandName];

    if (command) {
      try {
        await command.callback(state, ...args);
      } catch (error) {
        console.error(`Error: ${error}`);
      }
    } else {
      console.log(`Unknown command: ${commandName}`);
    }

    rl.prompt();
  }
}
