import * as dotenv from 'dotenv';

dotenv.config();

function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  return value.toLowerCase() === 'true';
}

export const config = {
  baseUrl: process.env.BASE_URL ?? 'https://www.bing.com',
  browser: process.env.BROWSER ?? 'chromium',
  headless: parseBoolean(process.env.HEADLESS, true)
};
