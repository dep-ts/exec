/**
 * Result of command execution.
 */
export interface ExecResult {
  /** Exit code of the command */
  code: number;
  /** Standard output as a trimmed string, or null if empty */
  stdout: string | null;
  /** Standard error as a trimmed string, or null if empty */
  stderr: string | null;
}

/**
 * Options for executing a command.
 * Extends Deno.CommandOptions with a `variant` for controlling output.
 */
export interface ExecOptions extends Deno.CommandOptions {
  /**
   * How output is handled:
   * - `"piped"` (default) – capture output
   * - `"inherit"` – show live output in terminal
   * - `"null"` – discard output completely
   */
  variant?: 'piped' | 'inherit' | 'null';
}
