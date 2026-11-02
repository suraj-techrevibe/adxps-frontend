import type { Area } from "react-easy-crop";

const MAX_OUTPUT_WIDTH = 2160;
const MAX_OUTPUT_BYTES = 2 * 1024 * 1024;
const ENCODE_QUALITIES = [0.92, 0.85, 0.75, 0.65, 0.55] as const;
const FALLBACK_MIME_TYPE = "image/jpeg";
// Only types the backend upload filter accepts (png/jpg/jpeg — no webp).
const SUPPORTED_MIME_TYPES = ["image/jpeg", "image/png"];

export interface CreateCroppedImageFileOptions {
  /** Original file name; its extension is replaced to match the encoded type. */
  fileName?: string;
  /** Original file MIME type, used to keep the same format when possible. */
  sourceType?: string;
  maxWidth?: number;
  maxBytes?: number;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Failed to read the selected image."));
    image.src = src;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, mimeType, quality));
}

async function encodeWithinLimit(
  canvas: HTMLCanvasElement,
  mimeType: string,
  maxBytes: number
): Promise<Blob | null> {
  for (const quality of ENCODE_QUALITIES) {
    const blob = await canvasToBlob(canvas, mimeType, quality);
    if (!blob) return null;
    if (blob.size <= maxBytes) return blob;
    // The quality option is ignored for png, so retrying would produce the same blob.
    if (mimeType === "image/png") break;
  }
  return null;
}

function extensionForMimeType(mimeType: string): string {
  return mimeType === "image/png" ? "png" : "jpg";
}

/**
 * Renders the selected crop region of an image onto a canvas and returns it as
 * a File, preserving the source format where possible and staying within the
 * given byte limit (quality is lowered progressively before giving up).
 */
export async function createCroppedImageFile(
  imageSrc: string,
  pixelCrop: Area,
  options: CreateCroppedImageFileOptions = {}
): Promise<File> {
  const {
    fileName = "cover",
    sourceType,
    maxWidth = MAX_OUTPUT_WIDTH,
    maxBytes = MAX_OUTPUT_BYTES,
  } = options;

  if (!pixelCrop.width || !pixelCrop.height) {
    throw new Error("Invalid cover selection. Please try again.");
  }

  const image = await loadImage(imageSrc);

  const scale = Math.min(1, maxWidth / pixelCrop.width);
  const outputWidth = Math.max(1, Math.round(pixelCrop.width * scale));
  const outputHeight = Math.max(1, Math.round(pixelCrop.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = outputWidth;
  canvas.height = outputHeight;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Failed to process cover image in this browser.");
  }
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";

  // Clamp the source rectangle to the natural bounds to avoid transparent edges
  // caused by sub-pixel rounding of the crop area.
  const sourceX = Math.max(0, Math.min(pixelCrop.x, image.naturalWidth - 1));
  const sourceY = Math.max(0, Math.min(pixelCrop.y, image.naturalHeight - 1));
  const sourceWidth = Math.max(1, Math.min(pixelCrop.width, image.naturalWidth - sourceX));
  const sourceHeight = Math.max(1, Math.min(pixelCrop.height, image.naturalHeight - sourceY));

  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    0,
    0,
    outputWidth,
    outputHeight
  );

  const preferredTypes = [
    ...(sourceType && SUPPORTED_MIME_TYPES.includes(sourceType) ? [sourceType] : []),
    FALLBACK_MIME_TYPE,
  ];
  const mimeTypes = preferredTypes.filter(
    (type, index) => preferredTypes.indexOf(type) === index
  );

  for (const mimeType of mimeTypes) {
    const blob = await encodeWithinLimit(canvas, mimeType, maxBytes);
    if (blob) {
      const baseName =
        fileName
          .replace(/\.[^.]+$/, "")
          .replace(/[^\w-]+/g, "-")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, "") || "cover";
      return new File([blob], `${baseName}.${extensionForMimeType(mimeType)}`, {
        type: blob.type,
      });
    }
  }

  throw new Error(
    "Cover image is too large even after compression. Please use a smaller image."
  );
}
