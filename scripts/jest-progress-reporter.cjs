'use strict';

// Jest reporter that numbers each `PASS`/`FAIL` header `[n/m]`, where n is
// the number of suites completed so far and m is the total number of suites
// in this run. Passed via `--reporters=<this file> --reporters=summary` from
// scripts/test-workspaces.mjs.
//
// The number is taken from `aggregatedResults` in `onTestResult` — Jest's own
// count — and rendered by reusing VerboseReporter's header via a copied
// project config whose `displayName` carries the label. This preserves
// streaming, colors, and verbose test details, and avoids re-parsing output
// (Jest's SummaryReporter re-prints FAIL headers for >20 suites, which a
// text transform would mis-number).
const path = require('node:path');
const { join } = path;

function loadVerboseReporter() {
  try {
    return require('@jest/reporters').VerboseReporter;
  } catch (err) {
    // Fall back to resolving @jest/reporters relative to the installed
    // jest package, in case it is not hoisted to the repo root. Require
    // the built file directly: the package's exports map only exposes
    // the root entry point.
    const jestPackage = require.resolve('jest/package.json');
    const reportersPackage = require.resolve('@jest/reporters/package.json', {
      paths: [path.dirname(jestPackage)],
    });
    return require(join(reportersPackage, '..', 'build', 'index.js')).VerboseReporter;
  }
}

const VerboseReporter = loadVerboseReporter();

class ProgressReporter extends VerboseReporter {
  constructor(globalConfig) {
    super(globalConfig);
    this._progress = null;
  }

  onTestResult(test, result, aggregatedResults) {
    this._progress = {
      done: aggregatedResults.testResults.length,
      total: aggregatedResults.numTotalTestSuites,
    };
    super.onTestResult(test, result, aggregatedResults);
  }

  printTestFileHeader(testPath, config, result) {
    if (!this._progress || this._progress.total <= 0) {
      super.printTestFileHeader(testPath, config, result);
      return;
    }
    const { done, total } = this._progress;
    const label = `[${done}/${total}]`;
    const original = config.displayName;
    super.printTestFileHeader(testPath, {
      ...config,
      displayName: {
        name: original?.name ? `${label} ${original.name}` : label,
        color: original?.color || 'white',
      },
    }, result);
  }
}

module.exports = ProgressReporter;
module.exports.default = ProgressReporter;
