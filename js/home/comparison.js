const MIN_SPLIT = 2;
const MAX_SPLIT = 98;
const KEY_STEPS = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2 };

function setUpModes(comparison, modeButtons) {
  const setMode = mode => {
    comparison.dataset.mode = mode;
    modeButtons.forEach(button => button.setAttribute('aria-pressed', button.value === mode));
  };
  modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.value)));
}

function setUpDivider(comparison) {
  const handle = comparison.querySelector('.comparison-handle');

  const setSplit = percent => {
    const split = Math.min(MAX_SPLIT, Math.max(MIN_SPLIT, percent));
    comparison.style.setProperty('--split', `${split}%`);
    handle.setAttribute('aria-valuenow', Math.round(split));
  };

  const moveToPointer = event => {
    const { left, width } = comparison.getBoundingClientRect();
    setSplit((event.clientX - left) / width * 100);
  };

  comparison.addEventListener('pointerdown', event => {
    if (comparison.dataset.mode !== 'split' || event.button) return;
    comparison.setPointerCapture(event.pointerId);
    moveToPointer(event);
  });

  comparison.addEventListener('pointermove', event => {
    if (comparison.hasPointerCapture(event.pointerId)) moveToPointer(event);
  });

  handle.addEventListener('keydown', event => {
    const step = KEY_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    setSplit(Number(handle.getAttribute('aria-valuenow')) + step);
  });
}

/** Before, After and Split modes, with a divider to drag or move with the arrow keys. */
export function setUpComparison(editor) {
  const comparison = editor.querySelector('.comparison');
  setUpModes(comparison, editor.querySelectorAll('.segmented-control button'));
  setUpDivider(comparison);
}
