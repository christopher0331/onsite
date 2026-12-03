/**
 * Node's type stripper does not add .ts to extensionless relative imports and
 * knows nothing about the `@/` → `src/` tsconfig alias. Next resolves both
 * itself; this loader is only for the scripts/test-*.mjs runners.
 */
const SRC_ROOT = new URL("../src/", import.meta.url);

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const aliased = new URL(specifier.slice(2), SRC_ROOT).href;
    return resolve(aliased, context, nextResolve);
  }
  const isRelativeOrFile =
    specifier.startsWith("./") || specifier.startsWith("../") || specifier.startsWith("file:");
  if (isRelativeOrFile && !/\.[cm]?[jt]sx?$/.test(specifier)) {
    return nextResolve(`${specifier}.ts`, context);
  }
  return nextResolve(specifier, context);
}
