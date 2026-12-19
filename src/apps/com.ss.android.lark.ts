import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ss.android.lark',
  name: '飞书',
  groups: [
    {
      key: 10,
      name: '功能类-自动查看原图',
      desc: '查看图片时自动点击"查看原图"',
      rules: [
        {
          activityIds:
            'com.ss.android.lark.widget.photo.preview.PhotoPagerActivity',
          fastQuery: true,
          matches: '[id="com.ss.android.lark:id/look_origin_icon"]',
          snapshotUrls: 'https://i.gkd.li/i/12840528',
        },
      ],
    },
  ],
});
