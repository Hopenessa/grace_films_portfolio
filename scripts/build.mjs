import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build, createServer } from "vite";

const args = process.argv.slice(2);
const flag = args.indexOf("--base");
const base = flag >= 0 ? args[flag + 1] : args.find((arg) => arg.startsWith("--base="))?.slice(7);
if (flag >= 0 && !base) throw new Error("--base requires a path");

const config = base === undefined ? {} : { base };
await build(config);
const server = await createServer({
  ...config,
  mode: "production",
  appType: "custom",
  server: { middlewareMode: true, ws: false, watch: null },
  ssr: { noExternal: ["styled-components"] },
});
try {
  const { render } = await server.ssrLoadModule("/src/entry-server.tsx");
  const { markup, styles } = render(server.config.rawBase);
  const output = resolve(server.config.root, "dist/index.html");
  const template = await readFile(output, "utf8");
  const root = '<div id="root"></div>';
  if (!template.includes(root) || !template.includes("</head>") || !markup.includes("<main") || !styles.includes("<style")) {
    throw new Error("Portfolio HTML could not be pre-rendered");
  }
  await writeFile(output, template.replace(root, () => '<div id="root">' + markup + "</div>").replace("</head>", () => styles + "</head>"));
} finally {
  await server.close();
}
