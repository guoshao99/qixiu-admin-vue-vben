import { BasicColumn, FormSchema } from '@/components/Table';
import { DescItem } from '@/components/Description';
import { Tag } from 'ant-design-vue';
import { h } from 'vue';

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
    customRender: ({ record }) => {
      const value = record.userType;
      let text;
      switch (value) {
        case 'COMPANY':
          text = '公司';
          break;
        case 'PERSONAL':
          text = '个人';
          break;
      }
      return h(Tag, () => text);
    },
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
    customRender: ({ record }) => {
      const value = record.gender;
      let text;
      switch (value) {
        case 0:
          text = '未知';
          break;
        case 1:
          text = '男';
          break;
        case 2:
          text = '女';
          break;
      }
      return h(Tag, () => text);
    },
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
    field: 'contactNumber',
    label: '联系电话',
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
    render: (_, record) => {
      if (record.userType === 'PERSONAL') {
        return '个人';
      } else if (record.userType === 'COMPANY') {
        return '公司';
      }
    },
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
    render: (_, record) => {
      if (record.gender === 0) {
        return '未知';
      } else if (record.gender === 1) {
        return '男';
      } else if (record.gender === 2) {
        return '女';
      }
    },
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
    field: 'follow',
    label: '是否跟进',
    render: (_, record) => {
      return record.follow ? '是' : '否';
    },
  },
  {
    field: 'remark',
    label: '备注',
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
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'content',
    label: '消息内容',
    required: false,
    component: 'InputTextArea',
    componentProps: {
      disabled: true,
      autosize: true,
    },
  },
  {
    field: 'email',
    label: '邮箱',
    required: false,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'contactNumber',
    label: '联系电话',
    required: false,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'userType',
    label: '用户类型',
    required: false,
    component: 'RadioButtonGroup',
    defaultValue: 'PERSONAL',
    componentProps: {
      disabled: true,
      options: [
        { label: '个人', value: 'PERSONAL' },
        { label: '公司', value: 'COMPANY' },
      ],
    },
  },
  {
    field: 'companyName',
    label: '公司名称',
    required: false,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'fullName',
    label: '全名',
    required: false,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'gender',
    label: '性别',
    required: false,
    component: 'RadioButtonGroup',
    defaultValue: 0,
    componentProps: {
      disabled: true,
      options: [
        { label: '未知', value: 0 },
        { label: '男', value: 1 },
        { label: '女', value: 2 },
      ],
    },
  },
  {
    field: 'busId',
    label: '业务ID',
    required: false,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'website',
    label: '网址',
    required: false,
    component: 'Input',
    componentProps: {
      disabled: true,
    },
  },
  {
    field: 'follow',
    label: '是否跟进',
    required: true,
    component: 'RadioButtonGroup',
    defaultValue: 0,
    componentProps: {
      options: [
        { label: '否', value: false },
        { label: '是', value: true },
      ],
    },
  },
  {
    field: 'remark',
    label: '备注',
    required: false,
    component: 'InputTextArea',
    componentProps: {
      maxlength: 200,
      autosize: true,
    },
  },
];
