import { context } from 'esbuild';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runBuild()
{
  try
  {
    // config watcher
    const entryPath = path.resolve(__dirname, 'assets', 'javascript', 'app.js');
    const outputPath = path.resolve(__dirname, 'public', 'js', 'main.min.js');
    const publicDir = path.resolve(__dirname, 'public');
    const ctx = await context({
      entryPoints: [entryPath],
      bundle: true,
      minify: false,
      minifyWhitespace: true,
      minifySyntax: true,
      outfile: outputPath,
      sourcemap: false,
      format: 'iife',
      minifyIdentifiers: false,
      banner: {js: `(() => new EventSource('/esbuild').addEventListener('change', () => location.reload()))();`},
    });
    await ctx.watch();
    // config server local reload for js
    const { port } = await ctx.serve({servedir: publicDir, port: 8888});
    console.log('👀 Monitorando alterações...');
    console.log(`🚀 Servidor rodando em http://localhost:${port}\n`);
  } catch (error) {
    console.error('❌ Falha ao iniciar o build:', error);
    process.exit(1);
  }
}
runBuild();