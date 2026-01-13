import { EAppEnv } from '@/types';

export function isAppEnv(val: unknown): val is EAppEnv {
  return val === EAppEnv.UNSTABLE || val === EAppEnv.PRODUCTION;
}
