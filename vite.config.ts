import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

const PLACEHOLDER_DOMAIN = 'https://YOUR-DOMAIN.example';
const ROOT_DIR = import.meta.dirname;

function resolveConfiguredSiteUrl(mode: string): string {
  const env = loadEnv(mode, ROOT_DIR, 'VITE_');
  const raw = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  if (raw && /^https?:\/\//i.test(raw)) {
    return raw;
  }
  return PLACEHOLDER_DOMAIN;
}

export default defineConfig(({ mode }) => {
  const siteUrl = resolveConfiguredSiteUrl(mode);

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Injects VITE_SITE_URL into HTML metadata and built robots.txt / sitemap.xml
      {
        name: 'site-url-seo-transform',
        transformIndexHtml(html: string): string {
          return html.split(PLACEHOLDER_DOMAIN).join(siteUrl);
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT_DIR, 'dist');
          for (const fileName of ['robots.txt', 'sitemap.xml']) {
            const targetPath = path.join(distDir, fileName);
            if (fs.existsSync(targetPath)) {
              const content = fs.readFileSync(targetPath, 'utf8');
              const updated = content.split(PLACEHOLDER_DOMAIN).join(siteUrl);
              if (updated !== content) {
                fs.writeFileSync(targetPath, updated, 'utf8');
              }
            }
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT_DIR, 'dist');
          const srcAssets = path.resolve(ROOT_DIR, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(ROOT_DIR, '.'),
      },
    },
    build: {
      target: 'es2022',
      cssMinify: true,
      sourcemap: false,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
