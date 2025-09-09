const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '22bj7j',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
