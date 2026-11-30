module.exports = {
  extends: 'lighthouse:default',
  settings: {
    onlyCategories: ['performance','accessibility','best-practices','seo'],
    formFactor: 'mobile',
    throttlingMethod: 'simulate',
    maxWaitForLoad: 12000,
    maxWaitForFcp: 9000,
  },
}
