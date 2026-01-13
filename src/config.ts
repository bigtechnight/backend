import * as dotenv from 'dotenv';
import * as process from 'process';
import { EAppEnv } from './types';
import { isAppEnv } from './utilities/isAppEnv';

dotenv.config();

if (!isAppEnv(process.env.APP_ENV)) {
  throw new Error('APP_ENV is not set');
}

export const APP_ENV: EAppEnv = isAppEnv(process.env.APP_ENV)
  ? process.env.APP_ENV
  : EAppEnv.UNSTABLE;
