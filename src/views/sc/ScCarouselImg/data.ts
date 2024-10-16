import { BasicColumn, FormSchema } from '@/components/Table';
import { DescItem } from '@/components/Description';
import { uploadApi } from '@/api/sys/upload';
import { Tag, Image } from 'ant-design-vue';
import { h } from 'vue';

/**
 * 表格列
 */
export const columns: BasicColumn[] = [
  {
    title: '展示模块',
    dataIndex: 'module',
    width: 80,
    customRender: ({ record }) => {
      const value = record.module;
      let text;
      switch (value) {
        case 'HOME_BANNER':
          text = '首页轮播图';
          break;
      }
      return text;
    },
  },
  {
    title: '名称',
    dataIndex: 'name',
    width: 80,
  },
  {
    title: '标题',
    dataIndex: 'title',
    width: 80,
  },
  {
    title: '跳转链接',
    dataIndex: 'jumpLink',
    width: 80,
  },
  {
    title: '跳转类型',
    dataIndex: 'jumpType',
    width: 80,
    customRender: ({ record }) => {
      const value = record.jumpType;
      let text;
      switch (value) {
        case 'IN_STATION':
          text = '站内';
          break;
        case 'OUT_STATION':
          text = '站外';
          break;
      }
      return h(Tag, () => text);
    },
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
    field: 'module',
    label: '展示模块',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {},
    colProps: { span: 8 },
  },
  {
    field: 'jumpType',
    label: '跳转类型',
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
    field: 'module',
    label: '展示模块',
    render: (_, record) => {
      if (record.module === 'HOME_BANNER') {
        return '首页轮播图';
      }
    },
  },
  {
    field: 'name',
    label: '名称',
  },
  {
    field: 'title',
    label: '标题',
  },
  {
    field: 'cover',
    label: '封面图',
    render: (_, record) => {
      return h(Image, {
        src: record.cover,
      });
    },
  },
  {
    field: 'pic',
    label: '轮播图',
    render: (_, record) => {
      return h(Image, {
        src: record.pic,
      });
    },
  },
  {
    field: 'jumpLink',
    label: '跳转链接',
  },
  {
    field: 'jumpType',
    label: '跳转类型',
    render: (_, record) => {
      if (record.jumpType === 'IN_STATION') {
        return '站内';
      } else if (record.jumpType === 'OUT_STATION') {
        return '站外';
      }
    },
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
    field: 'module',
    label: '展示模块',
    required: true,
    component: 'Select',
    defaultValue: 'HOME_BANNER',
    componentProps: {
      placeholder: '请选择展示模块',
      options: [{ label: '首页轮播图', value: 'HOME_BANNER' }],
    },
  },
  {
    field: 'name',
    label: '名称',
    required: true,
    component: 'Input',
    componentProps: {
      placeholder: '请输入名称',
      maxlength: 100,
    },
  },
  {
    field: 'title',
    label: '标题',
    required: true,
    component: 'Input',
    componentProps: {
      placeholder: '请输入标题',
      maxlength: 100,
    },
  },
  {
    field: 'jumpType',
    label: '跳转类型',
    required: true,
    component: 'RadioGroup',
    defaultValue: 'IN_STATION',
    componentProps: {
      options: [
        { label: '站内', value: 'IN_STATION' },
        { label: '站外', value: 'OUT_STATION' },
      ],
    },
  },
  {
    field: 'jumpLink',
    label: '跳转链接',
    required: false,
    component: 'Input',
    componentProps: {
      placeholder: '如果选择站内跳转请填写完整地址',
      maxlength: 300,
    },
  },
  {
    field: 'cover',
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
    field: 'pic',
    label: '展示图片',
    required: true,
    component: 'ImageUpload',
    componentProps: {
      placeholder: '请上传展示图片',
      api: uploadApi,
      accept: ['png', 'jpeg', 'jpg'],
      maxSize: 2,
      maxNumber: 1,
    },
  },
];
