import {BasicColumn, FormSchema} from '@/components/Table';
import {DescItem} from '@/components/Description';

/**
 * 表格列
 */
export const columns: BasicColumn[] = [
  {
    title: '书架ID',
    dataIndex: 'bookshelfId',
    width: 80,
  },
  {
    title: '标题',
    dataIndex: 'title',
    width: 80,
  },
  {
    title: '预览效果',
    dataIndex: 'viewEffect',
    width: 80,
    customRender: ({ record }) => {
      return record.viewEffect === 'TURN_BOOK' ? '翻书' : '';
    },
  },
  {
    title: '作者昵称',
    dataIndex: 'author',
    width: 80,
  },
  {
    title: '访问量',
    dataIndex: 'pageView',
    width: 80,
  },
  {
    title: '点赞数量',
    dataIndex: 'likeCount',
    width: 80,
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    width: 80,
  },
];

/**
 * 查询条件
 */
export const queryFormSchema: FormSchema[] = [
  {
    field: 'bookshelfId',
    label: '书架ID',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'viewEffect',
    label: '预览效果',
    component: 'Select',
    componentProps: {
      options: [
        { label: '翻书', value: 'TURN_BOOK' },
        // { label: '上下滑动', value: 'SLIDE_UP_DOWN' },
      ],
    },
    colProps: { span: 8 },
  },
  {
    field: 'author',
    label: '作者昵称',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'makeMondth',
    label: '制作方式',
    component: 'Select',
    componentProps: {
      options: [
        { label: '上传图片', value: 'UP_IMAGE' },
        { label: '上传PDF', value: 'UP_PDF' },
      ],
    },
    colProps: { span: 8 },
  },
  {
    field: '[beginAt, endAt]',
    label: '创建时间区间',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD',
      placeholder: ['开始时间', '结束时间'],
      // 不显示时分秒部分
      showTime: false,
    },
    colProps: { span: 8 },
  },
];

/**
 * 查看详情表单
 */
export const retrieveDetailFormSchema: DescItem[] = [
  {
    field: 'bookshelfId',
    label: '书架ID',
  },
  {
    field: 'title',
    label: '标题',
  },
  {
    field: 'showTitle',
    label: '显示标题',
  },
  {
    field: 'viewEffect',
    label: '预览效果',
  },
  {
    field: 'coverImage',
    label: '封面图',
  },
  {
    field: 'bgImage',
    label: '背景图',
  },
  {
    field: 'bgColor',
    label: '背景颜色',
  },
  {
    field: 'author',
    label: '作者昵称',
  },
  {
    field: 'avatar',
    label: '作者头像',
  },
  {
    field: 'pageView',
    label: '访问量',
  },
  {
    field: 'showPageView',
    label: '显示访问量',
  },
  {
    field: 'likeCount',
    label: '点赞数量',
  },
  {
    field: 'showLike',
    label: '显示点赞量',
  },
  {
    field: 'showMusic',
    label: '显示背景音乐',
  },
  {
    field: 'bgMusic',
    label: '背景音乐',
  },
  {
    field: 'musicName',
    label: '音乐名称',
  },
  {
    field: 'musicAutoplay',
    label: '音乐自动播放',
  },
  {
    field: 'loopPlay',
    label: '循环播放',
  },
  {
    field: 'albumDesc',
    label: '画册描述',
  },
  {
    field: 'shareDesc',
    label: '分享描述',
  },
  {
    field: 'makeMondth',
    label: '制作方式',
  },
  {
    field: 'createdAt',
    label: '创建时间',
  },
  {
    field: 'updatedAt',
    label: '更新时间',
  },
  {
    field: 'showSound',
    label: '显示音效',
  },
  {
    field: 'showZoom',
    label: '显示缩放',
  },
  {
    field: 'showThumbnail',
    label: '显示缩略图',
  },
  {
    field: 'showAutoPlay',
    label: '显示自动播放',
  },
  {
    field: 'showShare',
    label: '显示分享',
  },
  {
    field: 'showDown',
    label: '显示下载',
  },
  {
    field: 'showFull',
    label: '显示全屏',
  },
  {
    field: 'shotBottomTool',
    label: '显示底部工具栏',
  },
];
