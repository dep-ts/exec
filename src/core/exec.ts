import { ExecResult, ExecOptions } from './types.ts';

/**
 * Execute a command.
 *
 * ### Modes
 * - **Normal mode** (default): `stdout: 'piped'` → output captured and returned.
 *   ```ts
 *   const { stdout } = await exec('git', { args: ['status'] });
 *   console.log(stdout); // trimmed string or null if no output
 *   ```
 * - **Stream mode**: `stdout: 'inherit'` → output printed live to terminal.
 *   ```ts
 *   await exec('ls', { args: ['-la'], stdout: 'inherit' });
 *   ```
 *
 * The library adds a custom `variant` option that can be used as a shortcut
 * for both `stdout` and `stderr` (e.g. `{ variant: 'inherit' }`).
 *
 * @param command - Command name or full path (string | URL)
 * @param options - Execution options
 *   - `args?: string[]`
 *   - `stdout?: 'piped' | 'inherit' | 'null'`
 *   - `stderr?: 'piped' | 'inherit' | 'null'`
 *   - `variant?: 'piped' | 'inherit' | 'null'` – fallback for `stdout`/`stderr`
 *   - Any other `Deno.CommandOptions` are passed through.
 *
 * @returns Promise<ExecResult>
 *   - `code`: exit code
 *   - `stdout`: trimmed string **only when** `stdout` is `'piped'`; otherwise `null`
 *   - `stderr`: trimmed string **only when** `stderr` is `'piped'`; otherwise `null`
 *
 * @throws {Error} if `command` is empty
 */
export const exec = async (
  command: string | URL,
  options: ExecOptions = {}
): Promise<ExecResult> => {
  if (!command) throw new Error('Command cannot be empty');

  const stdout = options.stdout ?? options.variant ?? 'piped';
  const stderr = options.stderr ?? options.variant ?? 'piped';

  const cmd = new Deno.Command(command, {
    ...options,
    stdout: stdout as Deno.CommandOptions['stdout'],
    stderr: stderr as Deno.CommandOptions['stderr'],
  });

  const output = await cmd.output();

  const decode = (arr?: Uint8Array) =>
    arr ? new TextDecoder().decode(arr).trim() || null : null;

  return {
    code: output.code,
    stdout: stdout === 'piped' ? decode(output.stdout) : null,
    stderr: stderr === 'piped' ? decode(output.stderr) : null,
  };
};
