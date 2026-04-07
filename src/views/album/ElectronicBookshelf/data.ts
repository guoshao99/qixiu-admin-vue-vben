import { BasicColumn, FormSchema } from '@/components/Table';
import { DescItem } from '@/components/Description';
import { uploadApi } from '@/api/sys/upload';

/**
 * 表格列
 */
export const columns: BasicColumn[] = [
  {
    title: '书架名称',
    dataIndex: 'name',
    width: 80,
  },
  {
    title: '封面图',
    dataIndex: 'coverImage',
    width: 80,
  },
  {
    title: '书架描述',
    dataIndex: 'bookshelfDesc',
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
    field: 'name',
    label: '书架名称',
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
    field: 'name',
    label: '书架名称',
  },
  {
    field: 'coverImage',
    label: '封面图',
  },
  {
    field: 'bookshelfDesc',
    label: '书架描述',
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
    field: 'name',
    label: '书架名称',
    required: true,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'coverImage',
    label: '封面图',
    required: false,
    component: 'ImageUpload',
    componentProps: {
      api: uploadApi,
      accept: ['png', 'jpeg', 'jpg'],
      maxSize: 2,
      maxNumber: 1,
    },
  },
  {
    field: 'bookshelfDesc',
    label: '书架描述',
    required: false,
    component: 'InputTextArea',
    componentProps: {
      maxlength: 500,
      showCount: true,
    },
  },
];
