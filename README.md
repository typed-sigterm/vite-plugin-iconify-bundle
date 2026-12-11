# vite-plugin-iconify-bundle ![Latest version](https://img.shields.io/github/v/release/typed-sigterm/vite-plugin-iconify-bundle) ![License](https://img.shields.io/github/license/typed-sigterm/vite-plugin-iconify-bundle) ![OSS Lifecycle](https://img.shields.io/osslifecycle?file_url=https%3A%2F%2Fraw.githubusercontent.com%2Ftyped-sigterm%2Fvite-plugin-iconify-bundle%2Fmain%2FOSSMETADATA) [![GitHub Stars](https://img.shields.io/github/stars/typed-sigterm/vite-plugin-iconify-bundle)](https://github.com/typed-sigterm/vite-plugin-iconify-bundle)

On-demand bundle Iconify icons to the client.

Originally developed to fix [nuxt/ui#5242](https://github.com/nuxt/ui/issues/5242), and the implementation is based on the idea from [@adamrybak](https://github.com/nuxt/ui/issues/5242#issuecomment-3713093172).

> [!TIP]
>
> If you're using Nuxt UI, this workaround has been [merged](https://github.com/nuxt/icon/pull/506) into Nuxt Icon v2.3.0.

## Installation

```bash
npm install -D vite-plugin-iconify-bundle
```

## Usage

1. Configure in `vite.config.ts`

    ```ts
    import { defineConfig } from 'vite';
    import iconifyOffline from 'vite-plugin-iconify-bundle';

    export default defineConfig({
      plugins: [
        iconifyOffline({
          module: '@iconify/vue',
          files: ['./components/**/*.vue', './pages/**/*.vue'],
        }),
      ],
    });
    ```

2. Add types in `tsconfig.json`

    ```json
    {
      "compilerOptions": {
        "types": ["vite-plugin-iconify-bundle/client"]
      }
    }
    ```

3. Install icon collections you want to use, e.g.,

    ```bash
    npm install -D @iconify-json/lucide @iconify-json/mdi
    ```

4. Initialize in `main.ts`

    ```ts
    import { loadIcons } from 'virtual:iconify-bundle';
    
    loadIcons();
    ```

## Options

See `Options` interface in `src/index.ts`.
