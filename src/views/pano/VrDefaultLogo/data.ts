import { BasicColumn, FormSchema } from '@/components/Table';
import { DescItem } from '@/components/Description';
import { uploadApi } from '@/api/sys/upload';

/**
 * 表格列
 */
export const columns: BasicColumn[] = [
  {
    title: '标题',
    dataIndex: 'title',
    width: 80,
  },
  {
    title: '类型',
    dataIndex: 'logoType',
    width: 80,
    helpMessage: '用于开发人员识别',
  },
  {
    title: '备注',
    dataIndex: 'remark',
    width: 80,
  },
  {
    title: '图片',
    dataIndex: 'logoUrl',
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
    label: '标题',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'logoType',
    label: '类型',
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
    label: '标题',
  },
  {
    field: 'logoType',
    label: '类型',
  },
  {
    field: 'remark',
    label: '备注',
  },
  {
    field: 'logoUrl',
    label: '地址',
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
    label: '标题',
    required: true,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'logoType',
    label: '类型',
    required: true,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'remark',
    label: '备注',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'logoUrl',
    label: '图片',
    required: true,
    component: 'ImageUpload',
    componentProps: {
      api: uploadApi,
      accept: ['png', 'jpeg', 'jpg'],
      maxSize: 2,
      maxNumber: 1,
    },
  },
];
