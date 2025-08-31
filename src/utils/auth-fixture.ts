import { request as baseRequest, test as base, APIRequestContext } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

type AuthFixtures = {
  authRequest: APIRequestContext;
};

export const test = base.extend<AuthFixtures>({
  authRequest: async ({}, use) => {
    const username = process.env.AUTH_USER || '';
    const password = process.env.AUTH_PASS || '';
    const ignoreHTTPS = process.env.IGNORE_HTTPS_ERRORS === 'true';
    const authHeader = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');

    const context = await baseRequest.newContext({
      baseURL: process.env.BASE_URL,
      ignoreHTTPSErrors: ignoreHTTPS, 
      extraHTTPHeaders: {
        'Authorization': authHeader,
      }
    });

    const response = await context.get('/basic-auth');
    if (response.status() !== 200) {
      throw new Error('Authentication failed');
    }

    await use(context); 
    await context.dispose();
  }
});