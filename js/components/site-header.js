/** Site header. On pages other than the home page, set home="index.html" so its links lead back there. */
class SiteHeader extends HTMLElement {
  connectedCallback() {
    const home = this.getAttribute('home') ?? '';
    this.innerHTML = `
      <header class="site-header band">
        <a class="brand" href="${home}#top"><img src="img/logo.svg" width="34" height="34" alt="">Chiaro</a>
        <nav aria-label="Page">
          <a href="${home}#today">What works</a>
          <a href="${home}#files">Your files</a>
          <a href="${home}#next">What’s next</a>
        </nav>
        <a class="button button-primary" href="${home}#install">Get Chiaro</a>
      </header>`;
  }
}

customElements.define('site-header', SiteHeader);
