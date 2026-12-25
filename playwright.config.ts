import { defineConfig } from "@playwright/test";

// Menguji build produksi dengan halaman pratinjau diaktifkan.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: { baseURL: "http://localhost:3100" },
  webServer: {
    command: "npm run build && npm run start -- -p 3100",
    env: { STUDYMATE_PREVIEW: "1" },
    url: "http://localhost:3100",
    timeout: 180_000,
  },
});
