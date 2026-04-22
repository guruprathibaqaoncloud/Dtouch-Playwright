import * as dotenv from 'dotenv';
dotenv.config();

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const testConfig = {
  baseURL: requireEnv('BASE_URL'),
  user: {
    username: requireEnv('TEST_USERNAME'),
    password: requireEnv('TEST_PASSWORD')
  },
  product: {
    name: requireEnv('PRODUCT_NAME')
  }
};
