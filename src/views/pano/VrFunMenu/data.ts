import { BasicColumn, FormSchema } from '@/components/Table';
import { DescItem } from '@/components/Description';

/**
 * 表格列
 */
export const columns: BasicColumn[] = [
  {
    title: '菜单名称',
    dataIndex: 'menuName',
    width: 80,
  },
  {
    title: '菜单图片',
    dataIndex: 'menuImg',
    width: 80,
  },
  {
    title: '菜单图片',
    dataIndex: 'menuImgAlt',
    width: 80,
  },
  {
    title: '排序',
    dataIndex: 'menuSort',
    width: 80,
  },
  {
    title: '提示文字',
    dataIndex: 'prompt',
    width: 80,
  },
  {
    title: '菜单类型',
    dataIndex: 'menuType',
    width: 80,
  },
  {
    title: '菜单状态',
    dataIndex: 'status',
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
    field: 'menuName',
    label: '菜单名称',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'menuImg',
    label: '菜单图片',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'menuImgAlt',
    label: '菜单图片',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'menuSort',
    label: '排序',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'prompt',
    label: '提示文字',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'menuType',
    label: '菜单类型',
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
    field: 'menuName',
    label: '菜单名称',
  },
  {
    field: 'menuImg',
    label: '菜单图片',
  },
  {
    field: 'menuImgAlt',
    label: '菜单图片',
  },
  {
    field: 'menuSort',
    label: '排序',
  },
  {
    field: 'status',
    label: '菜单状态',
  },
  {
    field: 'prompt',
    label: '提示文字',
  },
  {
    field: 'menuType',
    label: '菜单类型',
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
    field: 'menuName',
    label: '菜单名称',
    required: true,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'menuImg',
    label: '菜单图片',
    required: true,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'menuImgAlt',
    label: '菜单图片alt',
    required: true,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'menuSort',
    label: '排序',
    required: false,
    component: 'InputNumber',
    componentProps: {},
    defaultValue: 100,
  },
  {
    field: 'prompt',
    label: '提示文字',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'menuType',
    label: '菜单类型',
    required: true,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'status',
    label: '菜单状态',
    required: true,
    component: 'Select',
    componentProps: {
      options: [
        { label: '禁用', value: 0 },
        { label: '启用', value: 1 },
      ],
    },
  },
];
