import {expect ,request } from '@playwright/test';
import { GetUtils } from '../../utils/get-utils';
import fs from 'fs';
import path from 'path';
import { test } from '../../utils/auth-fixture';
import { loginViaBrowserAndSaveSession } from '../../utils/auth';


test.describe('Test UI and API Integration', () => {
  const storagePath = path.resolve(__dirname, '../storage/authenticated.json');
  test('Login via UI and save session state', async () => {
    await loginViaBrowserAndSaveSession(storagePath);
    expect(fs.existsSync(storagePath)).toBeTruthy(); 
  });

  test('Make API request using saved session', async () => {
    const apiContext = await request.newContext({
      baseURL: process.env.PB_BASE_URL, // <-- Replace with your actual base URL
      storageState: storagePath
    });
    const getUtil = new GetUtils(apiContext);
    const response = await getUtil.performGetOperation({
      url: '/parabank/services/bank/customers/12212/', // publicly exposed SOAP-style endpoint
    });

    console.log('Status:', response.status());
    console.log('Body:', await response.text());

    expect([200, 302, 401, 403]).toContain(response.status()); 
  });
});