// Keep the original links, event handlers and desktop nodes intact on resize.
(() => {
  const mobile = matchMedia('(max-width: 800px)');
  const menu = document.querySelector('header .bp-menu-button, header button.menu');
  // Keep the new pair of shortcuts together at the bottom of the viewport.
  const chat = document.querySelector('.rl-shortcuts') ? null : document.querySelector('.renewal-kakao');
  const position = document.createComment('Kakao shortcut');
  const toc = document.querySelector('.general-toc');
  const heading = toc?.querySelector('strong');
  const list = toc?.querySelector('ol');
  const disclosure = document.createElement('details');
  const summary = document.createElement('summary');
  disclosure.append(summary);
  disclosure.addEventListener('click', event => {
    if (event.target.closest('a[href^="#"]')) disclosure.open = false;
  });

  // center-motion updates aria-current while reading. Only move the horizontal
  // strip on section changes, never the page or a manually scrolled strip.
  const strip = document.querySelector('.section-nav');
  let previous;
  function revealCurrent() {
    const link = strip?.querySelector('[aria-current="location"]');
    if (!link || previous === link) return;
    previous = link;
    const box = strip.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.left < box.left + 12 || item.right > box.right - 12) {
      strip.scrollLeft += (item.left + item.right - box.left - box.right) / 2;
    }
  }
  const observer = new MutationObserver(revealCurrent);
  function layout() {
    if (mobile.matches) {
      if (chat && menu) {
        chat.before(position);
        menu.before(chat);
      }
      if (heading && list) {
        toc.append(disclosure);
        summary.append(heading);
        disclosure.append(list);
      }
      if (strip) {
        observer.observe(strip, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
        revealCurrent();
      }
    } else {
      observer.disconnect();
      previous = null;
      if (position.isConnected) position.replaceWith(chat);
      if (disclosure.isConnected) {
        disclosure.open = false;
        disclosure.replaceWith(heading, list);
      }
    }
  }
  mobile.addEventListener('change', layout);
  layout();
})();
