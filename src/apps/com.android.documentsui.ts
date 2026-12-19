import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.documentsui',
  name: '文件',
  groups: [
    {
      key: 3,
      name: '功能类-自动选择排序方式[修改日期（从新到旧）]',
      rules: [
        {
          fastQuery: true,
          activityIds: '.picker.PickActivity',
          matches:
            '[text="修改日期（从新到旧）"][checked=false][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/bf621eae-8268-4381-aa46-4161c7811cbe',
          snapshotUrls: 'https://i.gkd.li/i/23096908',
        },
      ],
    },
  ],
});
