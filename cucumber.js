module.exports = {
  default: {
    require: [
      'src/support/**/*.ts',
      'src/steps/**/*.ts'
    ],
    paths: ['features/**/*.feature'],
    requireModule: ['ts-node/register'],
    format: [
      'progress',
      'summary',
      'json:reports/cucumber-report.json'
    ],
    parallel: 2
  }
};
