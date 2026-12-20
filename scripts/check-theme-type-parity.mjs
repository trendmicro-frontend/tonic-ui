import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const packageName = '@tonic-ui/react';
const fileName = fileURLToPath(new URL('../theme-type-parity.ts', import.meta.url));
const { createTheme } = require(packageName);
const theme = createTheme();
const modes = ['light', 'dark'];
const verbose = process.argv.includes('--verbose');
const probes = [];
const source = [
  `import { createTheme } from '${packageName}';`,
  'const theme = createTheme();',
];

function* leaves(value, path = []) {
  if (value !== null && typeof value === 'object') {
    for (const key of Object.keys(value)) {
      yield* leaves(value[key], [...path, key]);
    }
  } else if (typeof value !== 'function') {
    yield { path, value };
  }
}

for (const mode of modes) {
  const view = theme.toColorMode(mode);
  source.push(`const ${mode} = theme.toColorMode('${mode}');`);
  const start = probes.length;
  for (const { path, value } of leaves(view)) {
    // Decimal keys and literal path syntax can only be represented reliably by tuples.
    const paths = [path];
    if (path.every(key => key && !/[.[\]]/.test(key))) {
      paths.push(path.join('.'));
    }
    for (const key of paths) {
      const expression = `${mode}.get(${JSON.stringify(key)}, false)`;
      const actual = view.get(key, false);
      const unresolved = value === undefined || !Object.is(actual, value)
        || (typeof value === 'string' && /\{[^{}]+\}|\[object Object\]/.test(value));
      probes.push({ mode, value, unresolved, index: source.length });
      source.push(`${expression};`);
    }
  }
  if (probes.length === start) {
    throw new Error(`No default theme leaves for ${mode}`);
  }
}

function classify(checker, type, { value, unresolved }) {
  if (unresolved) return 'UNRESOLVED';
  if (type.flags & ts.TypeFlags.Any) return 'ANY';
  if (type.flags & ts.TypeFlags.Unknown) return 'UNKNOWN';

  // A declared union can safely include more than this mode's literal value.
  let literal;
  if (typeof value === 'string') literal = checker.getStringLiteralType(value);
  else if (typeof value === 'number') literal = checker.getNumberLiteralType(value);
  else if (typeof value === 'boolean') literal = value ? checker.getTrueType() : checker.getFalseType();
  else if (value === null) literal = checker.getNullType();
  else return 'UNRESOLVED';
  return checker.isTypeAssignableTo(literal, type) ? 'MATCH' : 'MISMATCH';
}

function check(strictNullChecks) {
  const options = {
    strict: true,
    strictNullChecks,
    module: ts.ModuleKind.Node16,
    target: ts.ScriptTarget.ES2022,
    types: [],
    skipLibCheck: true,
    noEmit: true,
  };
  const host = ts.createCompilerHost(options);
  const entry = ts.resolveModuleName(packageName, fileName, options, host).resolvedModule;
  if (entry?.extension !== ts.Extension.Dts) {
    throw new Error(`Missing built declarations for ${packageName}. Build the packages first.`);
  }
  const consumer = ts.createSourceFile(fileName, source.join('\n'), options.target, true);
  const getSourceFile = host.getSourceFile;
  host.getSourceFile = (name, ...args) => name === fileName ? consumer : getSourceFile(name, ...args);
  const program = ts.createProgram([fileName], options, host);
  const diagnostics = ts.getPreEmitDiagnostics(program);
  console.log(`${packageName} strictNullChecks=${strictNullChecks} diagnostics=${diagnostics.length}`);
  if (diagnostics.length) {
    console.error(ts.formatDiagnostics(diagnostics, host));
    process.exitCode = 1;
  }

  const checker = program.getTypeChecker();
  for (const mode of modes) {
    const counts = { MATCH: 0, MISMATCH: 0, UNKNOWN: 0, ANY: 0, UNRESOLVED: 0 };
    for (const probe of probes) {
      if (probe.mode !== mode) continue;
      const { expression } = consumer.statements[probe.index];
      const type = checker.getTypeAtLocation(expression);
      const result = classify(checker, type, probe);
      counts[result]++;
      const failed = result === 'MISMATCH' || result === 'UNRESOLVED';
      if (failed) process.exitCode = 1;
      if (failed || (verbose && result !== 'MATCH')) {
        console.error(`${result} ${source[probe.index]} runtime=${JSON.stringify(probe.value)} declared=${checker.typeToString(type)}`);
      }
    }
    console.log(mode, JSON.stringify(counts));
  }
}

// Keep the compiler graph local to each pass so the next one can reclaim it.
check(true);
check(false);
