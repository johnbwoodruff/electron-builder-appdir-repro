import { build, context } from 'esbuild';
import { readFileSync, copyFileSync, mkdirSync } from 'fs';
import { execSync } from 'child_process';
import path from 'path';

const isDev = process.env.NODE_ENV === 'development';

// Function to copy electron package.json to dist folder
function copyElectronPackageJson() {
  try {
    // Ensure dist directory exists
    mkdirSync('./dist/apps/repro-app', { recursive: true });

    // Copy electron/package.json to dist/package.json
    copyFileSync('./electron/package.json', './dist/apps/repro-app/package.json');
    console.log(
      '📋 Copied electron/package.json to dist/apps/repro-app/package.json'
    );
  } catch (error) {
    console.error('Failed to copy electron package.json:', error.message);
  }
}

// Read tsconfig paths for alias configuration
const tsconfig = JSON.parse(readFileSync('./tsconfig-electron.json', 'utf8'));
const pathMapping = tsconfig.compilerOptions.paths || {};

// Convert TypeScript paths to esbuild aliases
const alias = {};
Object.entries(pathMapping).forEach(([key, [value]]) => {
  alias[key] = path.resolve(value);
});

const buildOptions = {
  entryPoints: ['main.ts'],
  bundle: true,
  outdir: 'dist/apps/repro-app',
  outExtension: { '.js': '.js' },
  platform: 'node',
  target: 'node18',
  format: 'esm',
  packages: 'external',
  sourcemap: isDev,
  minify: !isDev,

  // Plugins
  plugins: [],

  // External dependencies (shouldn't be bundled)
  external: [
    'electron',
    '@electron/rebuild',
    'electron-builder',
    // Node.js built-in modules
    'util',
    'fs',
    'path',
    'os',
    'crypto',
    'stream',
    'events',
    'buffer',
    'url',
    'querystring',
    'http',
    'https',
    'net',
    'tls',
    'zlib',
    'child_process',
    'cluster',
    'dgram',
    'dns',
    'domain',
    'readline',
    'repl',
    'string_decoder',
    'tty',
    'vm',
    'worker_threads',
    'perf_hooks',
    'async_hooks',
    'inspector'
  ],

  // Resolve .js extensions to .ts files
  resolveExtensions: ['.ts', '.js', '.mjs'],

  // Path mapping aliases
  alias,

  // Handle TypeScript decorator metadata
  tsconfigRaw: {
    compilerOptions: {
      experimentalDecorators: true,
      emitDecoratorMetadata: true
    }
  },

  // Define environment variables
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production')
  }
};

if (isDev) {
  // Development: watch mode
  copyElectronPackageJson(); // Copy package.json for development
  const ctx = await context(buildOptions);
  await ctx.watch();
  console.log('👀 Watching for changes...');
} else {
  // Production: single build
  console.log('🏗️ Building for production...');
  await build(buildOptions);
  copyElectronPackageJson(); // Copy package.json for production
  console.log('📦 Build complete!');
}
