import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.bankcomm.Bankcomm',
  name: '交通银行',
  groups: [
    {
      key: 0,
      name: '全屏广告-弹窗广告',
      desc: '点击关闭',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.bankcomm.module.biz.home.MainActivity',
          matches: '[vid="popup_close"]',
          snapshotUrls: 'https://i.gkd.li/i/15046998',
        },
      ],
    },
    {
      key: 1,
      name: '更新提示',
      desc: '点击 暂不更新',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            '[id = "com.bankcomm.Bankcomm:id/tvNotNow" && text = "暂不更新"]',
          snapshotUrls: 'https://i.gkd.li/i/12842484',
        },
      ],
    },
  ],
});
