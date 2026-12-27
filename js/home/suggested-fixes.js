import { createPhotoCanvas } from '../photo-canvas.js';

const PHOTO_URL = 'img/blue.jpg';

const clampAdjustment = value => Math.min(100, Math.max(-100, value));

function readFix(row) {
  return {
    row,
    checkbox: row.querySelector('[type=checkbox]'),
    strength: row.querySelector('slider-control'),
    state: row.querySelector('.fix-state'),
    adjustments: Object.entries(JSON.parse(row.dataset.fix)),
  };
}

function showState({ row, checkbox, strength, state }) {
  row.classList.toggle('is-skipped', !checkbox.checked);
  state.textContent = checkbox.checked ? 'On' : 'Skipped';
  strength.disabled = !checkbox.checked;
}

function combineAdjustments(fixes) {
  const active = fixes.filter(({ checkbox }) => checkbox.checked);
  return Object.fromEntries(active.flatMap(({ adjustments, strength }) =>
    adjustments.map(([name, value]) => [name, clampAdjustment(value * (strength.value / 100))])));
}

/** The mock-up of suggested fixes, each with a switch and a strength slider. */
export async function setUpSuggestedFixes() {
  const suggestions = document.querySelector('.suggestions');
  const form = suggestions.querySelector('.suggestions-panel');
  const fixes = [...form.querySelectorAll('.fix')].map(readFix);
  let drawPhoto;

  const update = () => {
    fixes.forEach(showState);
    drawPhoto?.(combineAdjustments(fixes));
  };

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', update);
  update();

  try {
    drawPhoto = await createPhotoCanvas(suggestions.querySelector('canvas'), PHOTO_URL);
    update();
  } catch (error) {
    // The corrected still photo stays visible under the empty canvas.
    console.error(error);
  }
}
