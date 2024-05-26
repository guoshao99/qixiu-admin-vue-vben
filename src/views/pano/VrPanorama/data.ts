import { BasicColumn, FormSchema } from '@/components/Table';
import { DescItem } from '@/components/Description';

/**
 * 表格列
 */
export const columns: BasicColumn[] = [
  {
    title: '全景标题',
    dataIndex: 'title',
    width: 80,
  },
  {
    title: '全景对内标题',
    dataIndex: 'internalTitle',
    width: 80,
  },
  {
    title: '全景封面',
    dataIndex: 'cover',
    width: 80,
  },
  {
    title: '全景分类',
    dataIndex: 'categoryId',
    width: 80,
  },
  {
    title: '全景关键词',
    dataIndex: 'keyword',
    width: 80,
  },
  {
    title: '全景简介',
    dataIndex: 'introduction',
    width: 80,
  },
  {
    title: '访问量',
    dataIndex: 'pageView',
    width: 80,
  },
  {
    title: '点赞量',
    dataIndex: 'likeCount',
    width: 80,
  },
  {
    title: '作者昵称',
    dataIndex: 'author',
    width: 80,
  },
  {
    title: '作者头像',
    dataIndex: 'authorAvatar',
    width: 80,
  },
  {
    title: '修改人',
    dataIndex: 'uodatedBy',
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
    field: 'title',
    label: '全景标题',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'internalTitle',
    label: '全景对内标题',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'keyword',
    label: '全景关键词',
    component: 'Input',
    componentProps: {},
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
    field: 'title',
    label: '全景标题',
  },
  {
    field: 'internalTitle',
    label: '全景对内标题',
  },
  {
    field: 'cover',
    label: '全景封面',
  },
  {
    field: 'categoryId',
    label: '全景分类',
  },
  {
    field: 'keyword',
    label: '全景关键词',
  },
  {
    field: 'introduction',
    label: '全景简介',
  },
  {
    field: 'pageView',
    label: '访问量',
  },
  {
    field: 'likeCount',
    label: '点赞量',
  },
  {
    field: 'author',
    label: '作者昵称',
  },
  {
    field: 'authorAvatar',
    label: '作者头像',
  },
  {
    field: 'uodatedBy',
    label: '修改人',
  },
  {
    field: 'createdAt',
    label: '创建时间',
  },
  {
    field: 'updatedAt',
    label: '更新时间',
  },
];

/**
 * 新增/编辑表单
 */
export const insertOrUpdateFormSchema: FormSchema[] = [
  {
    field: 'id',
    // 只是为了把ID带过来
    label: '主键ID',
    component: 'Render',
    ifShow: false,
  },
  {
    field: 'title',
    label: '全景标题',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'internalTitle',
    label: '全景对内标题',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'cover',
    label: '全景封面',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'categoryId',
    label: '全景分类',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'keyword',
    label: '全景关键词',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'introduction',
    label: '全景简介',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'pageView',
    label: '访问量',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'likeCount',
    label: '点赞量',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'author',
    label: '作者昵称',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'authorAvatar',
    label: '作者头像',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'uodatedBy',
    label: '修改人',
    required: false,
    component: 'Input',
    componentProps: {},
  },
];
