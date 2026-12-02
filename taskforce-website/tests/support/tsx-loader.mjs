// Node module hooks for tests: resolve the "@/" alias and extensionless imports,
// transpile .tsx with the project's TypeScript (JSX: react-jsx), and replace CSS
// imports with an empty module. Plain .ts still goes through Node's type stripping.
import { existsSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const src = new URL("../../src/", import.meta.url);
const emptyModule = "data:text/javascript,export default {};";

function probe(url) {
  const file = fileURLToPath(url);
  if (existsSync(file) && statSync(file).isFile()) return url.href;
  for (const suffix of [".ts", ".tsx", "/index.ts", "/index.tsx"]) {
    if (existsSync(file + suffix)) return pathToFileURL(file + suffix).href;
  }
  return null;
}

export async function resolve(specifier, context, next) {
  if (specifier.endsWith(".css")) return { url: emptyModule, shortCircuit: true };
  // next has no "exports" map, so Node needs the extension that the bundler would add.
  if (/^next\/[a-z-]+$/.test(specifier)) return next(`${specifier}.js`, context);
  if (specifier.startsWith("@/")) {
    const url = probe(new URL(specifier.slice(2), src));
    if (url) return { url, shortCircuit: true };
  }
  if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith(src.href)) {
    const url = probe(new URL(specifier, context.parentURL));
    if (url) return { url, shortCircuit: true };
  }
  return next(specifier, context);
}

export async function load(url, context, next) {
  if (!url.endsWith(".tsx")) return next(url, context);
  const fileName = fileURLToPath(url);
  const { outputText } = ts.transpileModule(await readFile(fileName, "utf8"), {
    fileName,
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });
  return { format: "module", source: outputText, shortCircuit: true };
}
