import dotenv from 'dotenv';
dotenv.config();

export const testconfig = {
email: process. env. TEST_EMAIL || '',
password: process.env. TEST_PASSWORD || '',
baseUrl: process.env.BASE_URL || "https://react-redux.realworld.io"
};