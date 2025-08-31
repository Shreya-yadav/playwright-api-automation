import { defineConfig, devices } from '@playwright/test';
import path from 'path';

export default defineConfig({
  testDir: './src/tests',
  reporter: [
    ['html'],
    ['allure-playwright']
  ],
});