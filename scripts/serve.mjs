import { context } from "esbuild";

const build = await context({
  entryPoints: ["src/main.ts"],
  bundle: true,
  splitting: true,
  platform: "browser",
  target: "es2020",
  format: "esm",
  minify: true,
  entryNames: "[name]",
  chunkNames: "chunks/[name]",
  outdir: "dist"
});

await build.watch();
const { host, port } = await build.serve({
  host: "127.0.0.1",
  port: Number(process.env.PORT ?? 5173),
  servedir: "."
});

console.log(`Portfolio available at http://${host}:${port}`);
