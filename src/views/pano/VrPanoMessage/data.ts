import {BasicColumn, FormSchema} from '@/components/Table';
import {DescItem} from '@/components/Description';

/**
 * 表格列
 */
export const columns: BasicColumn[] = [
  {
    title: '用户ID',
    dataIndex: 'userId',
    width: 80,
  },
  {
    title: '邮箱',
    dataIndex: 'email',
    width: 80,
  },
  {
    title: '联系电话',
    dataIndex: 'contactNumber',
    width: 80,
  },
  {
    title: '用户类型',
    dataIndex: 'userType',
    width: 80,
  },
  {
    title: '公司名称',
    dataIndex: 'companyName',
    width: 80,
  },
  {
    title: '全名',
    dataIndex: 'fullName',
    width: 80,
  },
  {
    title: '性别',
    dataIndex: 'gender',
    width: 80,
  },
  {
    title: '业务ID',
    dataIndex: 'busId',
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
    field: 'userId',
    label: '用户ID',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'email',
    label: '邮箱',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'contactNumber',
    label: '联系电话',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'userType',
    label: '用户类型',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'companyName',
    label: '公司名称',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'fullName',
    label: '全名',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'gender',
    label: '性别',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'busId',
    label: '业务ID',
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
    field: 'userId',
    label: '用户ID',
  },
  {
    field: 'content',
    label: '消息内容',
  },
  {
    field: 'email',
    label: '邮箱',
  },
  {
    field: 'contactNumber',
    label: '联系电话',
  },
  {
    field: 'userType',
    label: '用户类型',
  },
  {
    field: 'companyName',
    label: '公司名称',
  },
  {
    field: 'fullName',
    label: '全名',
  },
  {
    field: 'gender',
    label: '性别',
  },
  {
    field: 'busId',
    label: '业务ID',
  },
  {
    field: 'website',
    label: '网址',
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
    field: 'userId',
    label: '用户ID',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'content',
    label: '消息内容',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'email',
    label: '邮箱',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'contactNumber',
    label: '联系电话',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'userType',
    label: '用户类型',
    required: true,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'companyName',
    label: '公司名称',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'fullName',
    label: '全名',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'gender',
    label: '性别',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'busId',
    label: '业务ID',
    required: false,
    component: 'Input',
    componentProps: {},
  },
  {
    field: 'website',
    label: '网址',
    required: false,
    component: 'Input',
    componentProps: {},
  },
];
