import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const IMAGE_EXT_RE = /\.(jpe?g|png|webp|avif)$/i;

function readSortedFrameUrls(rootDir: string): string[] {
  const framesDir = path.resolve(rootDir, 'public/frames');
  if (!fs.existsSync(framesDir)) return [];

  return fs
    .readdirSync(framesDir)
    .filter((file) => IMAGE_EXT_RE.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((file) => `/frames/${file}`);
}

function framesManifestPlugin(): Plugin {
  const virtualId = 'virtual:frames';
  const resolvedId = '\0virtual:frames';
  let rootDir = process.cwd();

  return {
    name: 'frames-manifest',
    configResolved(config) {
      rootDir = config.root;
    },
    resolveId(id) {
      if (id === virtualId) return resolvedId;
      return null;
    },
    load(id) {
      if (id === resolvedId) {
        const urls = readSortedFrameUrls(rootDir);
        return `export const frameUrls = ${JSON.stringify(urls)};`;
      }
      return null;
    },
    configureServer(server) {
      const framesDir = path.resolve(rootDir, 'public/frames');
      server.watcher.add(framesDir);

      const invalidate = (filePath: string) => {
        if (filePath.startsWith(framesDir)) {
          const mod = server.moduleGraph.getModuleById(resolvedId);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
            server.ws.send({ type: 'full-reload' });
          }
        }
      };

      server.watcher.on('add', invalidate);
      server.watcher.on('unlink', invalidate);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), framesManifestPlugin()],
});
