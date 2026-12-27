/** Site footer, the same on every page. */
class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="site-footer band">
        <span class="brand"><img src="img/logo.svg" width="30" height="30" alt="">Chiaro</span>
        <span>Version 0.1.0, early MVP</span>
        <a href="https://github.com/ChiaroLab/chiaro">Source code on GitHub</a>
      </footer>`;
  }
}

customElements.define('site-footer', SiteFooter);
