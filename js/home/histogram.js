const BIN_COUNT = 60;
const BIN_GAP = 1;
const MIN_BAR_HEIGHT = 0.02;
// RGBA values to skip between samples: every fourth pixel is enough for the shape.
const SAMPLE_STEP = 16;

function histogramColors() {
  const rootStyle = getComputedStyle(document.documentElement);
  return ['red', 'green', 'blue'].map(channel => rootStyle.getPropertyValue(`--histogram-${channel}`).trim());
}

function countLevels(pixels) {
  const channels = [0, 1, 2].map(() => new Uint32Array(BIN_COUNT));
  for (let i = 0; i < pixels.length; i += SAMPLE_STEP) {
    for (let channel = 0; channel < 3; channel++) {
      channels[channel][pixels[i + channel] * BIN_COUNT >> 8]++;
    }
  }
  return channels;
}

/** Return a function that draws the red, green and blue histogram of RGBA pixels. */
export function createHistogram(canvas) {
  const colors = histogramColors();
  const context = canvas.getContext('2d');

  return pixels => {
    const channels = countLevels(pixels);
    const peak = Math.max(...channels.flatMap(counts => [...counts]));
    const { clientWidth: width, clientHeight: height } = canvas;
    const pixelRatio = window.devicePixelRatio || 1;
    const barWidth = (width - (BIN_COUNT - 1) * BIN_GAP) / BIN_COUNT;

    // Setting the size also clears the canvas and resets its scale.
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    context.scale(pixelRatio, pixelRatio);
    context.globalAlpha = 0.62;
    context.globalCompositeOperation = 'screen';

    channels.forEach((counts, channel) => {
      context.fillStyle = colors[channel];
      counts.forEach((count, bin) => {
        const barHeight = Math.max(MIN_BAR_HEIGHT, count / peak) * height;
        context.fillRect(bin * (barWidth + BIN_GAP), height - barHeight, barWidth, barHeight);
      });
    });
  };
}
