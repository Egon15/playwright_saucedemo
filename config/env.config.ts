import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  baseURL: process.env.BASE_URL,
  username: process.env.SAUCE_USERNAME || '',
  password: process.env.SAUCE_PASSWORD || '',
};