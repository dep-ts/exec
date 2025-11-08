# @dep/exec 🚀

> A tiny, type-safe wrapper for executing shell commands in Deno with flexible output handling.

## [![JSR version](https://jsr.io/badges/@dep/exec)](https://jsr.io/@dep/exec)

## Features ✨

- **Simple API** – One function, full power
- **Normal & Stream modes** – Capture output or stream live to terminal
- **Custom `variant` shortcut** – Set both `stdout`/`stderr` at once
- **TypeScript-first** – Full types, zero runtime surprises
- **Zero dependencies** – Lightweight, fast, pure Deno

---

## Installation 📦

- **Deno**:
  ```bash
  deno add jsr:@dep/exec
  ```
  Then import as an ES module:
  ```typescript
  import { exec } from '@dep/exec';
  ```

---

## Usage 🎯

### API 🧩

#### Normal Mode (default) – Capture output

```ts
import { exec } from '@dep/exec';

const { stdout, stderr, code } = await exec('git', {
  args: ['status', '--short'],
});

console.log('Exit code:', code);
console.log('Output:', stdout); // string or null
console.log('Errors:', stderr); // string or null
```

#### Stream Mode – Live terminal output

```ts
await exec('ls', {
  args: ['-la'],
  stdout: 'inherit',
  stderr: 'inherit',
});
```

#### Using `variant` shortcut

```ts
// Stream both stdout & stderr
await exec('npm', { args: ['run', 'build'], variant: 'inherit' });

// Capture only stdout, discard stderr
const { stdout } = await exec('deno', {
  args: ['--version'],
  variant: 'piped',
  stderr: 'null',
});
```

#### Full control with Deno.CommandOptions

```ts
await exec('echo', {
  args: ['Hello'],
  cwd: '/tmp',
  env: { DEBUG: '1' },
  stdout: 'piped',
  stderr: 'null',
});
```

#### Result type

```ts
interface ExecResult {
  code: number;
  stdout: string | null;
  stderr: string | null;
}
```

#### Options type

```ts
interface ExecOptions extends Deno.CommandOptions {
  variant?: 'piped' | 'inherit' | 'null';
}
```

---

## License 📄

MIT License – see [LICENSE](LICENSE) for details.

**Author:** Estarlin R ([estarlincito.com](https://estarlincito.com))
