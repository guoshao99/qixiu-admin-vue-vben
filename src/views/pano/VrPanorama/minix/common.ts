import { nanoid } from 'nanoid';

/**
 * 标记点ID前缀
 */
export const markerPrefix = 'xgy';

//开关显示文本
export const checkedChildren = '开';
export const unCheckedChildren = '关';

/**
 * 默认颜色
 */
export const predefineColors = [
  '#FF0000',
  '#00FF00',
  '#0000FF',
  '#FFFF00',
  '#00FFFF',
  '#FF00FF',
  '#FFFFFF',
  '#000000',
  '#808080',
  '#A52A2A',
  '#FFA500',
  '#FFC0CB',
  '#FFD700',
  '#C0C0C0',
  '#000080',
  '#006400',
];

/**
 * 所有需要显示高亮色的元素class
 */
export const iconClasss = [
  '.IconMore-iIkDoK',
  '.IconPlus-hmSMER',
  '.IconArrow-iORbpK',
  '.IconOff-gOYnoh',
  '.IconOn-hohULD',
  '.IconClose-cPStkx',
  '.IconReset-bflkAe',
  '.highlight',
];

/**
 * 热点类型下拉列表
 */
export const hotMarkerTypes = [
  { value: 'SCENE_CHANGE', label: '场景切换' },
  { value: 'PRE_SCENE', label: '上一场景' },
  { value: 'NEXT_SCENE', label: '下一场景' },
  { value: 'LINK', label: '超链接' },
  { value: 'PHONE', label: '电话' },
  { value: 'TEXT', label: '文本' },
  { value: 'ARTICLE', label: '文章' },
  { value: 'VIDEO', label: '视频' },
  { value: 'MESSAGE_INQUIRY', label: '留言咨询' },
  { value: 'NO_OPERATE', label: '无操作' },
];

/**
 * 底部-场景分组，加号左右箭头 svg ...鼠标进出事件
 */
export function sceneGroupSvgEvent(className: String) {
  const groupSvgs = document.querySelectorAll(className);
  const originalFillColor = '#909090';
  const newFillColor = '#FFF';
  groupSvgs.forEach((svg) => {
    svg.addEventListener('mouseenter', () => {
      const path = svg.querySelector('path[fill]');
      path.setAttribute('fill', newFillColor);
    });

    svg.addEventListener('mouseleave', () => {
      const path = svg.querySelector('path[fill]');
      path.setAttribute('fill', originalFillColor);
    });
  });
}

export function redSceneGroupSvgEvent() {
  // 图标鼠标进入进出事件，显示高亮
  iconClasss.forEach((iconItem) => {
    sceneGroupSvgEvent(iconItem);
  });
}

//右侧-相关信息 表单上下箭头点击,需要优化
export function rightFormInfoOpenOrFold() {
  const eDdtcxElements = document.querySelectorAll('.eDdtcx');

  eDdtcxElements.forEach((element) => {
    const mt20Elements = element.querySelectorAll('.mt-20');
    mt20Elements.forEach((mt20Element) => {
      mt20Element.classList.toggle('hidden');
    });
  });

  const topSvgElement = document.querySelector('.IconOff-gOYnoh');
  topSvgElement.classList.toggle('hidden');

  const downSvgElement = document.querySelector('.IconOn-hohULD');
  downSvgElement.classList.toggle('hidden');
}

//右侧-相关信息 表单上下箭头点击,需要优化
export function hideOrShowForm() {
  const eDdtcxElements = document.querySelectorAll('.mb-10');

  eDdtcxElements.forEach((element) => {
    const mt20Elements = element.querySelectorAll('.mt-20');
    mt20Elements.forEach((mt20Element) => {
      mt20Element.classList.toggle('hidden');
    });
  });

  const topSvgElement = document.querySelector('.IconOff-gOYnoh');
  topSvgElement.classList.toggle('hidden');

  const downSvgElement = document.querySelector('.IconOn-hohULD');
  downSvgElement.classList.toggle('hidden');
}

/**
 * 右侧-相关信息展开收缩事件, 通过点击事件查找上级 .p-15然后在查找所有的.mt-20
 * @param event
 */
export function rightOpenOrShrink(event) {
  const target = event.target;
  // 获取当前点击元素的父元素
  const parentElement = target.closest('.p-15');
  //const parentElement = target.parentNode;
  const elements = parentElement.querySelectorAll('.mt-20');
  //隐藏元素
  elements.forEach((element) => {
    element.classList.toggle('hidden');
  });
  //箭头翻转 rotate-180 transform
  if (target.tagName === 'SVG' || target.tagName === 'svg') {
    target.classList.toggle('rotate-180');
    target.classList.toggle('transform');
  } else if (target.tagName === 'PATH' || target.tagName === 'path') {
    const parentSvg = target.parentElement;
    parentSvg.classList.toggle('transform');
    parentSvg.classList.toggle('rotate-180');
  } else {
    const svgElements = target.getElementsByTagName('svg');
    for (let i = 0; i < svgElements.length; i++) {
      svgElements[i].classList.toggle('rotate-180');
      svgElements[i].classList.toggle('transform');
    }
  }
}

/**
 * 获取下一个标记ID
 * @returns 标记ID
 */
export function nextMarkerId() {
  const markerId = markerPrefix + nanoid(10);
  return markerId;
}

// 定义防抖函数
export function debounce(func, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}
