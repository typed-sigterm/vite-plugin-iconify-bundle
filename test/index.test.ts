import { describe, expect, it, vi } from 'vitest';

// In-memory icon fixture — no real filesystem needed
const iconsData = {
  prefix: 'test',
  icons: {
    'air-vent': { body: '<path d="M0 0h24v24H0z"/>' },
    'check-square': { body: '<path d="M1 1h22v22H1z"/>' },
  },
};

vi.mock('node:fs/promises', () => ({
  stat: (path: string) => {
    if (path.endsWith('@iconify-json') || path.endsWith('icons.json'))
      return Promise.resolve({ isFile: () => true, isDirectory: () => true });
    return Promise.reject(new Error(`ENOENT: ${path}`));
  },
  readdir: () => Promise.resolve(['test']),
  readFile: (path: string) => {
    if (path.endsWith('icons.json'))
      return Promise.resolve(JSON.stringify(iconsData));
    return Promise.reject(new Error(`ENOENT: ${path}`));
  },
}));

const { default: iconifyOffline } = await import('../src/index');

describe('vite-plugin-iconify-offline', () => {
  it('should find icons via file scan', async () => {
    const plugin = iconifyOffline({ module: '@iconify/vue', files: ['**/*.txt'] });
    (plugin as any).configResolved({ command: 'build' });
    await plugin.buildStart.apply({});

    const result = await plugin.load.handler();
    expect(result).toContain('air-vent');
    expect(result).toContain('addIcon');
  });

  it('should handle additional icons', async () => {
    const plugin = iconifyOffline({
      module: '@iconify/vue',
      additional: ['test:check-square'],
      files: [],
    });
    (plugin as any).configResolved({ command: 'build' });

    const result = await plugin.load.handler();
    expect(result).toContain('check-square');
    expect(result).toContain('addIcon');
  });
});
