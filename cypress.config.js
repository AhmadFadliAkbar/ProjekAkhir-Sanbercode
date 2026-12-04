const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "fvkk97",
  retries: {
    runMode: 2,
    openMode: 0,
  },
  e2e: {
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 60000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
