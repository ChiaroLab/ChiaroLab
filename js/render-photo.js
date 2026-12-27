// The same math as src/photoai/core/ops in the Chiaro repository, applied in the app's order.
// The helpers return plain numbers: they run for every pixel, so they must not allocate.

const HIGHLIGHTS_START = 0.4;
const SHADOWS_END = 0.6;
const TONAL_RANGE = 0.6;

const luminance = (red, green, blue) => 0.2126 * red + 0.7152 * green + 0.0722 * blue;
const easeTone = position => position * Math.sqrt(position);
const pushFromMiddle = (value, amount) => Math.max(0, value + (value - 0.5) * amount);
const pullToMiddle = (value, amount) => Math.max(0, value + (0.5 - value) * amount);
const saturate = (value, gray, saturation) => gray + (value - gray) * saturation;

function applyContrast(value, contrast) {
  const distance = value - 0.5;
  return Math.max(0, 0.5 + distance * (1 + contrast) / (1 + Math.abs(contrast) * 2 * Math.abs(distance)));
}

// Exposure and contrast act on each channel alone, so one table covers both.
function buildToneTable(gain, contrast) {
  const table = new Float32Array(256);
  for (let level = 0; level < 256; level++) {
    const exposed = level / 255 * gain;
    table[level] = contrast ? applyContrast(exposed, contrast) : exposed;
  }
  return table;
}

function highlightRecoveryScale(luma, highlights) {
  const excess = luma - HIGHLIGHTS_START;
  return (HIGHLIGHTS_START + excess / (1 - highlights * excess / TONAL_RANGE)) / luma;
}

/**
 * Render a photo with a set of adjustments.
 * @param {Uint8ClampedArray} source RGBA pixels of the original photo.
 * @param {Uint8ClampedArray} target RGBA pixels to write. Rounds and clips to 0..255, like the app's export.
 * @param {Object<string, number>} adjustments exposure in EV; contrast, highlights, shadows, warmth, tint
 *   and saturation from -100 to 100. Missing ones count as 0.
 */
export function renderPhoto(source, target, adjustments) {
  const { exposure = 0, contrast = 0, highlights = 0, shadows = 0, warmth = 0, tint = 0, saturation = 0 } = adjustments;
  const toneTable = buildToneTable(2 ** exposure, contrast / 100 * 0.8);
  const highlightAmount = highlights / 100;
  const shadowAmount = shadows / 100;
  const warmthAmount = warmth / 100;
  const tintAmount = tint / 100;
  const redBalance = 1 + 0.25 * warmthAmount + 0.1 * tintAmount;
  const greenBalance = 1 - 0.1 * tintAmount;
  const blueBalance = 1 - 0.25 * warmthAmount + 0.1 * tintAmount;
  const saturationScale = 1 + saturation / 100;

  for (let i = 0; i < source.length; i += 4) {
    let red = toneTable[source[i]];
    let green = toneTable[source[i + 1]];
    let blue = toneTable[source[i + 2]];

    if (highlightAmount) {
      const luma = luminance(red, green, blue);
      if (luma > HIGHLIGHTS_START && highlightAmount < 0) {
        const scale = highlightRecoveryScale(luma, highlightAmount);
        red *= scale;
        green *= scale;
        blue *= scale;
      } else if (luma > HIGHLIGHTS_START) {
        const amount = easeTone(Math.min(1, (luma - HIGHLIGHTS_START) / TONAL_RANGE)) * highlightAmount;
        red = pushFromMiddle(red, amount);
        green = pushFromMiddle(green, amount);
        blue = pushFromMiddle(blue, amount);
      }
    }

    if (shadowAmount) {
      const luma = luminance(red, green, blue);
      if (luma < SHADOWS_END) {
        const amount = easeTone(Math.min(1, (SHADOWS_END - luma) / TONAL_RANGE)) * shadowAmount;
        red = pullToMiddle(red, amount);
        green = pullToMiddle(green, amount);
        blue = pullToMiddle(blue, amount);
      }
    }

    if (warmthAmount || tintAmount) {
      const lumaBefore = luminance(red, green, blue);
      red *= redBalance;
      green *= greenBalance;
      blue *= blueBalance;
      const lumaAfter = luminance(red, green, blue);
      const scale = lumaAfter > 1e-6 ? lumaBefore / lumaAfter : 1;
      red *= scale;
      green *= scale;
      blue *= scale;
    }

    if (saturationScale !== 1) {
      const gray = luminance(red, green, blue);
      red = saturate(red, gray, saturationScale);
      green = saturate(green, gray, saturationScale);
      blue = saturate(blue, gray, saturationScale);
    }

    target[i] = red * 255;
    target[i + 1] = green * 255;
    target[i + 2] = blue * 255;
    target[i + 3] = 255;
  }
}
