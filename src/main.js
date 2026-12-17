import './styles.css';
import './version-two.css';

const output = document.querySelector('output');
let count = 0n;
document.querySelector('button').addEventListener('click', () => {
  count += 1n;
  output.textContent = String(count);
});

const scheme = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const mode = document.documentElement.dataset.theme;
  document.documentElement.style.colorScheme = mode === 'dark' || (mode !== 'light' && scheme.matches) ? 'dark' : 'light';
}
scheme.addEventListener('change', applyTheme);
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
applyTheme();
// This local count has no corresponding FDC3 entity or remote data state.
