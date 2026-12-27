import { renderPhoto } from './render-photo.js';

async function loadBitmap(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load ${url}: ${response.status}`);
  return createImageBitmap(await response.blob());
}

/**
 * Load a photo into a canvas.
 * @returns {Promise<(adjustments: Object<string, number>) => void>} Redraws the photo, at most once per frame.
 */
export async function createPhotoCanvas(canvas, url, onDraw) {
  const bitmap = await loadBitmap(url);
  const { width, height } = bitmap;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0);
  const source = context.getImageData(0, 0, width, height).data;
  const output = context.createImageData(width, height);

  let isQueued = false;
  let latestAdjustments;

  const draw = () => {
    isQueued = false;
    renderPhoto(source, output.data, latestAdjustments);
    context.putImageData(output, 0, 0);
    onDraw?.(output.data);
  };

  return adjustments => {
    latestAdjustments = adjustments;
    if (isQueued) return;
    isQueued = true;
    requestAnimationFrame(draw);
  };
}
