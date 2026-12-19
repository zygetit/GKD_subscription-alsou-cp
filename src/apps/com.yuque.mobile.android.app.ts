import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.yuque.mobile.android.app',
  name: '语雀',
  groups: [
    {
      key: 0,
      name: '局部广告-"用语雀公众号"横幅提示',
      desc: '点x取消提示',
      rules: [
        {
          activityIds:
            'com.yuque.mobile.android.app.rn.activity.ReactNativeMainActivity',
          matches: 'TextView[text="了解更多"] + ViewGroup[clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/12911014',
        },
      ],
    },
  ],
});
