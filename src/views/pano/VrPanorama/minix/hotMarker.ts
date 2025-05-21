import { MenuEnum, MarkerAction, MarkerWay } from '@/modules/pano/enum/panoramaEnum';


export function setMarker(currMarker: Object) {
  const mk = {
    id: currMarker.elementId,
    position: {
      yaw: currMarker.yaw,
      pitch: currMarker.pitch,
    },
    // image: currMarker.markerWayValue,
    size: { width: currMarker.width, height: currMarker.height },
    anchor: 'center center',
    tooltip: {
      content: currMarker.showTitle ? currMarker.title : null,
      position: 'top center',
    },
    scale: {
      //最小缩放比例，最大缩放比例
      zoom: [currMarker.scale / 100, 1],
    },
    visible: currMarker.visible,
    data: {
      generated: true,
      mk: currMarker,
    },
  };

  //自定义dom
  let pasterDiv = null;
  if (MarkerWay.IMAGE_LAYER === currMarker.markerWay || MarkerWay.VIDEO_LAYER === currMarker.markerWay) {
    pasterDiv = createCustomiDom(currMarker);
  }

  if (currMarker.markerWay == MarkerWay.SYSTEM_ICON || currMarker.markerWay == MarkerWay.IMAGE) {
    mk.image = currMarker.markerWayValue;
  } else if (currMarker.markerWay == MarkerWay.TEXT) {
    mk.html = '<div>' + currMarker.markerWayValue + '</div>';
  } else if (currMarker.markerWay == MarkerWay.VIDEO) {
    mk.videoLayer = currMarker.markerWayValue || 'xgy.mp4';
  } else if (currMarker.markerWay == MarkerWay.IMAGE_LAYER) {
    mk.elementLayer = pasterDiv;
  } else if (currMarker.markerWay == MarkerWay.VIDEO_LAYER) {
    mk.elementLayer = pasterDiv;
  } else if (currMarker.markerWay == MarkerWay.ELEMENT_LAYER) {
    mk.elementLayer = pasterDiv;
  }

  // dragMarker(currMarker.elementId);
  return mk;
}

/**
 * 自定义dom
 * @param currMarker 热点对象
 * @returns 贴片div
 */
function createCustomiDom(currMarker) {
  console.log('贴片div', currMarker);
  //自定义dom
  const pasterDiv = document.createElement('div');

  pasterDiv.style.width = currMarker.width + 'px';
  pasterDiv.style.height = currMarker.height + 'px';
  // pasterDiv.style.aspectRatio =  `${16/9}`;
  pasterDiv.style.border = 'none';
  pasterDiv.style.transform = `scale(${currMarker.scale / 100})`;

  if (MarkerWay.IMAGE_LAYER === currMarker.markerWay) {
    // 创建图片元素
    const img = document.createElement('img');
    img.src = currMarker.markerWayValue;
    img.style.width = '100%';
    img.style.height = '100%';
    pasterDiv.appendChild(img);
  } else if (MarkerWay.VIDEO_LAYER === currMarker.markerWay) {
    if (!currMarker.markerWayValue?.endsWith('.mp4')) {
      const img = document.createElement('img');
      img.src = currMarker.markerWayValue;
      img.style.width = '100%';
      img.style.height = '100%';
      pasterDiv.appendChild(img);
    } else {
      const video = document.createElement('video');
      video.src = currMarker.markerWayValue;
      video.style.width = '100%';
      video.style.height = '100%';
      video.style.objectFit = 'fill';
      // video.autoplay = currMarker.pasterAutoPlay;
      // video.loop = currMarker.pasterLoopPlay;
      pasterDiv.appendChild(video);
    }
  }

  return pasterDiv;
}

async function getBase64(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`图片获取失败，状态码: ${response.status}`);
    }
    const blob = await response.blob();
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    await new Promise((resolve, reject) => {
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
    });
    return reader.result;
  } catch (error) {
    console.error('转换图片为 base64 时出错:', error);
    throw error;
  }
}
