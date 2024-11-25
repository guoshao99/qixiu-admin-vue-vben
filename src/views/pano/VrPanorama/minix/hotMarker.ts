import { MenuEnum, MarkerAction, MarkerWay } from '@/enums/panoramaEnum';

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
      content: currMarker.title,
      position: 'top center',
    },
    // style: {
    //   backgroundColor: 'rgba(1, 0, 0, 0.5)',
    //   border: '1px solid rgb(250 100 0)'
    // },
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

  if (currMarker.markerWay == MarkerWay.SYSTEM_ICON || currMarker.markerWay == MarkerWay.IMAGE) {
    mk.image = currMarker.markerWayValue;
  } else if (currMarker.markerWay == MarkerWay.TEXT) {
    mk.html = '<div>' + currMarker.markerWayValue + '</div>';
  } else if (currMarker.markerWay == MarkerWay.VIDEO) {
    mk.videoLayer = currMarker.markerWayValue || 'xgy.mp4';
  } else if (currMarker.markerWay == MarkerWay.IMAGE_LAYER) {
    mk.imageLayer = currMarker.markerWayValue || 'https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/66d2af58f7af97ef76e7d7f2.jpg.min.jpg';
  } else if (currMarker.markerWay == MarkerWay.VIDEO_LAYER) {
    mk.videoLayer = currMarker.markerWayValue || 'https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/66cda0faf7af4621ac519265.mp4';
  }

  // dragMarker(currMarker.elementId);
  return mk;
}
