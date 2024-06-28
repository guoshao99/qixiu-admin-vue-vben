import { BasicColumn, FormSchema } from '@/components/Table';
import { DescItem } from '@/components/Description';

/**
 * 表格列
 */
export const columns: BasicColumn[] = [
  {
    title: '分类类型',
    dataIndex: 'categoryType',
    width: 80,
  },
  {
    title: '分类名称',
    dataIndex: 'categoryName',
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
    field: 'categoryName',
    label: '分类名称',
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
    field: 'categoryType',
    label: '分类类型',
  },
  {
    field: 'categoryName',
    label: '分类名称',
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
    field: 'categoryType',
    label: '分类类型',
    required: true,
    component: 'Input',
    rules: [{ required: true }],
    // defaultValue: 'SYSTEM',
    componentProps: {
      disabled: true,
      // options: [
      //   {
      //     label: '系统数据',
      //     value: 'SYSTEM',
      //     key: 'SYSTEM',
      //   },
      //   {
      //     label: '用户数据',
      //     value: 'USER',
      //     key: 'USER',
      //   },
      // ],
    },
  },
  {
    field: 'categoryName',
    label: '分类名称',
    required: true,
    component: 'Input',
    componentProps: {},
  },
];
