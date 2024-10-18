import { BasicColumn, FormSchema } from '@/components/Table';
import { DescItem } from '@/components/Description';
import { uploadApi } from '@/api/sys/upload';
import { Tag } from 'ant-design-vue';
import { h } from 'vue';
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
    title: '公开作品',
    dataIndex: 'openWork',
    width: 80,
    customRender: ({ record }) => {
      return h(Tag, () => record.openWork ? '公开' : '不公开');
    },
  },
  {
    title: '作者昵称',
    dataIndex: 'author',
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
    field: 'siftWork',
    label: '精选作品',
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
    colProps: { span: 8 },
  },
  {
    field: 'openWork',
    label: '公开作品',
    component: 'Select',
    componentProps: {
      options: [
        { label: '公开', value: 1 },
        { label: '不公开', value: 0 },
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
    field: 'title',
    label: '全景标题',
  },
  {
    field: 'categoryId',
    label: '全景分类',
  },
  {
    field: 'keyword',
    label: '关键词',
  },
  {
    field: 'introduction',
    label: '全景简介',
  },
  {
    field: 'coverImage',
    label: '封面图',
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
    required: true,
    component: 'InputTextArea',
    componentProps: {
      placeholder: '请输入全景标题',
      maxlength: 500,
      showCount: true,
    },
  },
  {
    field: 'categoryId',
    label: '全景分类',
    required: true,
    component: 'Select',
    componentProps: {
      placeholder: '请选择全景分类',
    },
  },
  {
    field: 'openWork',
    label: '公开作品',
    required: true,
    component: 'RadioGroup',
    defaultValue: true,
    componentProps: {
      options: [
        { label: '公开', value: true },
        { label: '不公开', value: false },
      ],
    },
  },
  {
    field: 'keyword',
    label: '关键词',
    required: true,
    component: 'InputTextArea',
    componentProps: {
      placeholder: '请输入关键词,多个使用英文逗号隔开',
      maxlength: 500,
      showCount: true,
    },
  },
  {
    field: 'coverImage',
    label: '封面图',
    required: true,
    component: 'ImageUpload',
    componentProps: {
      api: uploadApi,
      accept: ['png', 'jpeg', 'jpg'],
      maxSize: 2,
      maxNumber: 1,
    },
  },
  {
    field: 'introduction',
    label: '作品简介',
    required: true,
    component: 'InputTextArea',
    componentProps: {
      placeholder: '请输入作品简介',
      maxlength: 4000,
      showCount: true,
    },
  },
  {
    field: 'workAbstract',
    label: '作品摘要',
    required: false,
    component: 'InputTextArea',
    componentProps: {
      placeholder: '请输入作品摘要,默认获取作品简介前200个字符',
      maxlength: 255,
      showCount: true,
    },
  },
  {
    field: 'author',
    label: '作者昵称',
    required: false,
    component: 'Input',
    componentProps: {
      placeholder: '请输入作者昵称',
      maxlength: 50,
      showCount: true,
    },
  },
  {
    field: 'authorAvatar',
    label: '作者头像',
    required: false,
    component: 'ImageUpload',
    componentProps: {
      api: uploadApi,
      accept: ['png', 'jpeg', 'jpg'],
      maxSize: 2,
      maxNumber: 1,
    },
  },
];
