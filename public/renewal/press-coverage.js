(() => {
  const section = document.getElementById('press-coverage');
  const list = document.getElementById('press-coverage-list');
  if (!section || !list) return;

  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null) node.textContent = String(value);
    return node;
  };

  fetch('/api/public-press', { credentials: 'same-origin' })
    .then((response) => { if (!response.ok) throw Error('Unavailable'); return response.json(); })
    .then(({ articles }) => {
      if (!Array.isArray(articles) || !articles.length) return;
      const fragment = document.createDocumentFragment();
      articles.forEach((article) => {
        if (!article || !article.title || !article.url) return;
        let target;
        try { target = new URL(article.url, location.origin); } catch { return; }
        if (!['http:', 'https:'].includes(target.protocol)) return;
        const link = make('a', 'press-coverage-card');
        link.href = target.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        if (article.image_url) {
          let imageUrl;
          try { imageUrl = new URL(article.image_url, location.origin); } catch {}
          if (imageUrl && ['http:', 'https:'].includes(imageUrl.protocol)) {
            const photo = make('img', 'press-coverage-photo');
            photo.src = imageUrl.href;
            photo.alt = '';
            photo.loading = 'lazy';
            link.appendChild(photo);
          }
        }
        if (!link.querySelector('img')) link.appendChild(make('div', 'press-coverage-fallback', article.outlet || 'PRESS'));
        const inner = make('div', 'press-coverage-copy');
        inner.appendChild(make('span', 'press-coverage-outlet', article.outlet || '언론보도'));
        inner.appendChild(make('h3', 'press-coverage-title', article.title));
        inner.appendChild(make('span', 'press-coverage-date', article.date || '기사 원문 보기 ↗'));
        link.appendChild(inner);
        fragment.appendChild(link);
      });
      if (!fragment.childNodes.length) return;
      list.replaceChildren(fragment);
      section.hidden = false;
    })
    .catch(() => { /* Keep the rest of the homepage usable. */ });
})();
