/* Shared enhancement only. Content and navigation remain usable without JavaScript. */
(() => {
  const topics = [...document.querySelectorAll('.topic-panel')];
  topics.forEach(panel => panel.addEventListener('toggle', () => {
    if (panel.open) topics.forEach(other => { if (other !== panel) other.open = false; });
  }));
  const openTopicFromHash = () => {
    const panel = topics.find(item => `#${item.id}` === location.hash);
    if (panel) {
      topics.forEach(other => { other.open = other === panel; });
    }
  };
  openTopicFromHash();
  addEventListener('hashchange', openTopicFromHash);
  const content = document.querySelector('.article-content');
  if (!content) return;
  const links = [...document.querySelectorAll('.contents-links a')];
  const targetIds = new Set(links.map(a => a.getAttribute('href')?.slice(1)));
  const sections = [...content.querySelectorAll('section[id], h3[id], h4[id]')]
    .filter(section => targetIds.has(section.id));
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.querySelectorAll('progress').forEach(p => { p.value = max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0; });
    let active = sections[0]?.id;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= 180) active = s.id; });
    links.forEach(a => {
      const selected = a.getAttribute('href') === `#${active}`;
      a.classList.toggle('is-active', selected);
      if (selected) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
  links.forEach(a => a.addEventListener('click', () => document.querySelector('.mobile-contents')?.removeAttribute('open')));
  document.querySelector('[data-print]')?.addEventListener('click', () => print());


  // Add this shared control to every article, including future HTML articles.
  const header = document.querySelector('.site-header');
  const actions = header?.querySelector('.header-actions');
  if (actions) {
    header.classList.add('has-reader-controls');
    const focusButton = document.createElement('button');
    focusButton.type = 'button';
    focusButton.className = 'focus-toggle';
    focusButton.textContent = 'Focus reading';
    focusButton.setAttribute('aria-pressed', 'false');
    focusButton.setAttribute('aria-label', 'Enter focus reading');
    const mainId = content.closest('main')?.id;
    if (mainId) focusButton.setAttribute('aria-controls', mainId);
    actions.insertBefore(focusButton, actions.querySelector('[data-print]'));

    const setFocusReading = enabled => {
      // Hold the visible paragraph or heading in place when the text reflows.
      const headerBottom = header.getBoundingClientRect().bottom;
      const anchor = [...content.querySelectorAll('h2, h3, h4, p, pre, figure')]
        .find(element => {
          const rect = element.getBoundingClientRect();
          return rect.bottom > headerBottom && rect.top < innerHeight;
        });
      const previousTop = anchor?.getBoundingClientRect().top;
      document.body.classList.toggle('is-focus-reading', enabled);
      focusButton.textContent = enabled ? 'Exit focus' : 'Focus reading';
      focusButton.setAttribute('aria-pressed', String(enabled));
      focusButton.setAttribute('aria-label', enabled ? 'Exit focus reading' : 'Enter focus reading');
      focusButton.title = enabled ? 'Exit focus reading (Escape)' : 'Hide navigation and widen the article';
      if (anchor) {
        scrollBy({ top: anchor.getBoundingClientRect().top - previousTop, behavior: 'instant' });
      }
      update();
    };
    focusButton.addEventListener('click', () => {
      setFocusReading(!document.body.classList.contains('is-focus-reading'));
    });
    addEventListener('keydown', event => {
      // Escape closes an open diagram first; a second Escape exits reading mode.
      if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('dialog[open]')) return;
      if (!document.body.classList.contains('is-focus-reading')) return;
      event.preventDefault();
      setFocusReading(false);
      focusButton.focus();
    });
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'diagram-dialog';
  dialog.setAttribute('aria-labelledby', 'diagram-viewer-title');
  dialog.innerHTML = '<h2 id="diagram-viewer-title">Diagram</h2><p>Zoom for details. Scroll across the image when enlarged. Press Escape to close.</p><div class="zoom-toolbar"><button type="button" aria-label="Zoom out" data-zoom="out">−</button><output aria-live="polite">100%</output><button type="button" aria-label="Zoom in" data-zoom="in">+</button><button type="button" data-zoom="reset">Reset zoom</button><button type="button" data-close>Close diagram</button></div><div class="diagram-viewport"><img alt="" class="diagram-zoom-100"></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const output = dialog.querySelector('output');
  let zoom = 100;
  let opener;
  const setZoom = value => {
    zoom = Math.max(100, Math.min(300, value));
    image.className = `diagram-zoom-${zoom}`;
    output.textContent = `${zoom}%`;
    dialog.querySelector('[data-zoom="out"]').disabled = zoom === 100;
    dialog.querySelector('[data-zoom="in"]').disabled = zoom === 300;
  };
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus());
  dialog.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    setZoom(button.dataset.zoom === 'reset' ? 100 : zoom + (button.dataset.zoom === 'in' ? 25 : -25));
  }));
  content.addEventListener('click', async event => {
    if (!(event.target instanceof Element)) return;
    const copy = event.target.closest('[data-copy]');
    if (copy) {
      const code = copy.closest('.code-block')?.querySelector('pre code');
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent);
        copy.textContent = 'Copied ✓';
      } catch { copy.textContent = 'Select and copy code'; }
      setTimeout(() => { copy.textContent = 'Copy'; }, 2000);
    }
    const trigger = event.target.closest('[data-diagram]');
    if (trigger) {
      const source = trigger.querySelector('img');
      if (!source) return;
      event.preventDefault();
      opener = trigger;
      image.src = source.src;
      image.alt = source.alt;
      dialog.querySelector('h2').textContent = source.alt || 'Diagram';
      setZoom(100);
      dialog.showModal();
    }
  });
})();
