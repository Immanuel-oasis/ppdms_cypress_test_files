import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,
  e2e: {
    "baseUrl": "https://ppdms.oasisproducts.ng",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
