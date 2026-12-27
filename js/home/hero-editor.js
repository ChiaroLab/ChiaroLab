import { createPhotoCanvas } from '../photo-canvas.js';
import { setUpComparison } from './comparison.js';
import { createHistogram } from './histogram.js';

const PHOTO_URL = 'img/dark.jpg';
const LOAD_ERROR_NOTE = 'The live preview could not load here. The photos show Brightness at +1.5 EV and Contrast at +10.';

/** The live editor at the top of the home page. */
export async function setUpHeroEditor() {
  const editor = document.querySelector('.editor');
  const form = editor.querySelector('.adjustments');
  const sliders = [...form.querySelectorAll('slider-control')];
  let drawPhoto;

  const update = () => drawPhoto?.(Object.fromEntries(sliders.map(slider => [slider.name, slider.value])));

  setUpComparison(editor);
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', update);
  form.querySelector('.adjustments-reset').addEventListener('click', () => {
    sliders.forEach(slider => slider.reset());
    update();
  });

  try {
    const drawHistogram = createHistogram(editor.querySelector('.histogram'));
    drawPhoto = await createPhotoCanvas(editor.querySelector('.comparison canvas'), PHOTO_URL, drawHistogram);
    update();
  } catch (error) {
    console.error(error);
    document.querySelector('.hero-note').textContent = LOAD_ERROR_NOTE;
  }
}
