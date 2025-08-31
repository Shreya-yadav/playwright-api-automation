import { chromium } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

export async function loginViaBrowserAndSaveSession(storagePath: string): Promise<void> {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${process.env.PB_BASE_URL}${process.env.LOGIN_URL}`);

  await page.fill(process.env.LOGIN_USERNAME_SELECTOR || 'input[name="username"]', process.env.LOGIN_USERNAME || '');
  await page.fill(process.env.LOGIN_PASSWORD_SELECTOR || 'input[name="password"]', process.env.LOGIN_PASSWORD || '');
  await page.click(process.env.LOGIN_SUBMIT_SELECTOR || 'button[type="submit"]');

  await page.waitForSelector(process.env.LOGIN_SUCCESS_SELECTOR || 'text=Dashboard', { timeout: 10000 });

  await context.storageState({ path: storagePath });
  await browser.close();
}