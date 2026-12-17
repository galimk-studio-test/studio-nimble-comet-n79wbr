import './styles.css';
import './actions.css';

const output = document.querySelector('output');
let count = 0n;
/** @param {bigint} value @returns {void} */
function setCount(value) {
  count = value;
  output.textContent = String(count);
}
document.querySelector('#increment').addEventListener('click', () => setCount(count + 1n));
document.querySelector('#reset').addEventListener('click', () => setCount(0n));

const scheme = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const mode = document.documentElement.dataset.theme;
  document.documentElement.style.colorScheme = mode === 'dark' || (mode !== 'light' && scheme.matches) ? 'dark' : 'light';
}
scheme.addEventListener('change', applyTheme);
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
applyTheme();
