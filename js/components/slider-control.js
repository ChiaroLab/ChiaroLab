const INPUT_ATTRIBUTES = ['name', 'min', 'max', 'step', 'value'];
const THUMB_WIDTH = 18;

function signOf(value) {
  if (value > 0) return '+';
  return value < 0 ? '−' : '';
}

function formatValue(value, unit) {
  if (unit === '%') return `${value}%`;
  if (unit === 'ev') return `${signOf(value)}${Math.abs(value).toFixed(1)} EV`;
  return signOf(value) + Math.abs(value);
}

/**
 * Labelled slider with a value pill. Sends normal input events; double-click resets it.
 *
 * Attributes: label, name, min, max, step, value,
 * unit ("ev" or "%"; signed number if missing),
 * origin ("left" fills from the left edge; from zero if missing),
 * reset-value (0 if missing).
 */
class SliderControl extends HTMLElement {
  #input;
  #output;

  connectedCallback() {
    if (this.#input) return;
    this.innerHTML = '<label class="slider"><span></span><output></output><input type="range"></label>';
    this.querySelector('span').textContent = this.getAttribute('label');
    this.#output = this.querySelector('output');
    this.#input = this.querySelector('input');
    for (const name of INPUT_ATTRIBUTES) {
      if (this.hasAttribute(name)) this.#input.setAttribute(name, this.getAttribute(name));
    }
    this.#input.addEventListener('input', () => this.#paint());
    this.#input.addEventListener('dblclick', () => {
      this.reset();
      this.#input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    this.#paint();
  }

  get name() {
    return this.#input.name;
  }

  get value() {
    return Number(this.#input.value);
  }

  set value(value) {
    this.#input.value = value;
    this.#paint();
  }

  set disabled(isDisabled) {
    this.#input.disabled = isDisabled;
  }

  reset() {
    this.value = Number(this.getAttribute('reset-value') ?? 0);
  }

  // Fills the track from its origin to the thumb and updates the value pill.
  #paint() {
    const origin = this.getAttribute('origin') === 'left' ? '0px' : this.#trackPosition(0);
    const thumb = this.#trackPosition(this.value);
    const [start, end] = this.value < 0 ? [thumb, origin] : [origin, thumb];
    this.#input.style.setProperty('--fill-start', start);
    this.#input.style.setProperty('--fill-end', end);

    const text = formatValue(this.value, this.getAttribute('unit'));
    this.#output.textContent = text;
    this.#input.setAttribute('aria-valuetext', text);
  }

  #trackPosition(value) {
    const { min, max } = this.#input;
    return `calc(${THUMB_WIDTH / 2}px + (100% - ${THUMB_WIDTH}px) * ${(value - min) / (max - min)})`;
  }
}

customElements.define('slider-control', SliderControl);
