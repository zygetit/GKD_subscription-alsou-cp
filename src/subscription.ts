import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups, { OPEN_AD_ORDER } from './globalGroups';
import { RawApp, RawAppGroup } from '@gkd-kit/api';

const apps = await batchImportApps(`${import.meta.dirname}/apps`);
const rawApps: RawApp[] = [];
apps.forEach((appConfig) => {
  appConfig.groups?.forEach((g: RawAppGroup) => {
    if (g.name.startsWith('开屏广告')) {
      g.order = OPEN_AD_ORDER;
    }
  });
  rawApps.push(appConfig);
});

export default defineGkdSubscription({
  id: 666406,
  name: 'GKD 精简订阅 · zygetit',
  version: 0,
  author: 'zygetit / AIsouler',
  checkUpdateUrl: './zygetit_gkd.version.json5',
  supportUri: 'https://github.com/zygetit/GKD_subscription-alsou-cp/issues',
  categories,
  globalGroups,
  apps: rawApps,
});
