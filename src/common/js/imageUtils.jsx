import imageCompression from "browser-image-compression";
import { pop_open } from "./common";

/**
 * 업로더(단일/다중) 공용 이미지 유틸
 */

// 미리보기용 썸네일 생성 (원본 파일 → 압축된 작은 blob)
export const makeThumbnail = async (file, { maxWidthOrHeight = 300, quality = 0.7 } = {}) => {
  const thumb = await imageCompression(file, {
    maxWidthOrHeight,
    initialQuality: quality,
    useWebWorker: true,
  });

  return {
    origin: file,
    thumbURL: URL.createObjectURL(thumb),
  };
};

// 원본 이미지 팝업 미리보기
export const openImagePreview = (src) => {
  const imgURL = typeof src === 'string' ? src : URL.createObjectURL(src);

  pop_open(
    <div className="p-4 justify-center flex">
      <img src={imgURL} className="max-w-full max-h-[80vh]" alt="" />
    </div>,
    "이미지 미리보기", false
  );
};
