import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.vending',
  name: 'Google Play 商店',
  groups: [
    {
      key: 2,
      name: '全屏广告-弹窗广告',
      desc: '点击[以后再说]/[不用了]',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 1,
          position: {
            left: 'width * 0.5',
            top: 'height * 0.75',
          },
          activityIds: 'com.google.android.finsky.activities.MainActivity',
          matches:
            '@LinearLayout[childCount=0][visibleToUser=true] -3 [text^="体验" || text^="隆重推出"]',
          snapshotUrls: [
            'https://i.gkd.li/i/15286041',
            'https://i.gkd.li/i/16397947',
          ],
        },
        {
          key: 2,
          activityIds: 'com.google.android.finsky.activities.MainActivity',
          matches:
            '[text="以后再说" || text="不用了" || text="No thanks" || text="Not now"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/14958783',
            'https://i.gkd.li/i/16079813',
            'https://i.gkd.li/i/17622043',
            'https://i.gkd.li/i/18135816',
            'https://i.gkd.li/i/18609168',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '通知提示-隐私政策更新',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.google.android.finsky.activities.MainActivity',
          matches: [
            '[text="更新 Google Play 隐私设置"]',
            '[text="知道了"][clickable=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/24982226',
        },
      ],
    },
  ],
});
