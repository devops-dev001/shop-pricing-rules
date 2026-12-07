// Release check: the passed tests must match the test count in the README.
// Usage: node scripts/check-test-count.js <jest result files>
const fs = require('fs');

const readme = fs.readFileSync('README.md', 'utf8');
const expected = Number(readme.match(/The test count is (\d+)/)[1]);

let passed = 0;
for (const file of process.argv.slice(2)) {
  passed += JSON.parse(fs.readFileSync(file, 'utf8')).numPassedTests;
}

if (passed !== expected) {
  console.log(`FAIL ${passed} tests passed, README says ${expected}`);
  process.exit(1);
}
console.log(`PASS ${passed} tests passed, README says ${expected}`);
