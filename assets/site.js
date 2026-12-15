// Static links remain usable without scripting. Enhance them into tabs and an image viewer.
(() => {
  const root = document.documentElement;
  const header = document.querySelector('header');
  const menu = document.querySelector('.toggle');
  const theme = document.querySelector('.theme');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const screenshot = document.querySelector('#mail source');
  function syncTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    const next = dark ? 'light' : 'dark';
    theme.dataset.next = next;
    theme.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    document.querySelector('meta[name="theme-color"]').content = dark ? '#071126' : '#e5f1ff';
    if (screenshot) {
      screenshot.media = dark ? 'not all' : 'all';
      screenshot.closest('a').href = dark ? 'assets/screenshots/conversation.jpg' : screenshot.srcset;
    }
  }
  theme.hidden = false;
  theme.onclick = () => {
    root.dataset.theme = theme.dataset.next;
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    syncTheme();
  };
  syncTheme();
  system.addEventListener('change', syncTheme);

  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 8);
  updateHeader();
  addEventListener('scroll', updateHeader, { passive: true });
  function setMenu(open) {
    header.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.hidden = false;
  menu.onclick = () => setMenu(!header.classList.contains('open'));
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia('(max-width:720px)').addEventListener('change', () => setMenu(false));

  function tabs(selector) {
    const group = document.querySelector(selector);
    group.setAttribute('role', 'tablist');
    const links = Array.from(group.querySelectorAll('a'));
    const panels = links.map(link => document.getElementById(link.hash.slice(1)));
    function select(index) {
      links.forEach((link, n) => {
        link.setAttribute('aria-selected', String(index === n));
        link.tabIndex = index === n ? 0 : -1;
        panels[n].hidden = index !== n;
      });
    }
    links.forEach((link, n) => {
      link.id = 'tab-' + panels[n].id;
      link.setAttribute('role', 'tab');
      link.setAttribute('aria-controls', panels[n].id);
      panels[n].setAttribute('role', 'tabpanel');
      panels[n].setAttribute('aria-labelledby', link.id);
      panels[n].tabIndex = 0;
      link.onclick = event => {
        event.preventDefault();
        select(n);
      };
      link.onkeydown = event => {
        const multiRow = group.offsetHeight > 70;
        const moves = { ArrowRight:1, ArrowLeft:-1, Home:-n, End:links.length-1-n, ' ':0 };
        if (multiRow) Object.assign(moves, { ArrowDown:3, ArrowUp:-3 });
        if (!Object.hasOwn(moves, event.key)) return;
        event.preventDefault();
        const i = (n + moves[event.key] + links.length) % links.length;
        select(i);
        links[i].focus();
      };
    });
    select(0);
    return () => {
      const match = links.findIndex(link => link.hash === location.hash);
      if (match < 0) return;
      select(match);
      group.scrollIntoView({block:'start',behavior:'instant'});
    };
  }
  const jumpTour = tabs('.switcher');
  const jumpInstall = tabs('.methods');
  function jump() {
    if (location.hash === '#jev') document.getElementById('jev').open = true;
    jumpTour();
    jumpInstall();
  }
  jump();
  addEventListener('hashchange', jump);

  for (const block of document.querySelectorAll('.code')) {
    const pre = block.querySelector('pre');
    const button = document.createElement('button');
    button.className = 'copy';
    button.type = 'button';
    button.textContent = 'Copy';
    button.setAttribute('aria-live', 'polite');
    let reset;
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent.trim());
        button.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Selected';
      }
      clearTimeout(reset);
      reset = setTimeout(() => { button.textContent = 'Copy'; }, 1800);
    };
    block.appendChild(button);
  }

  const dialog = document.querySelector('dialog');
  if (!dialog?.showModal) return;
  let gallery, slide;
  const preview = dialog.querySelector('.preview');
  const zoom = dialog.querySelector('.zoom-control');
  function magnify(active) {
    preview.classList.toggle('magnified', active);
    zoom.setAttribute('aria-pressed', String(active));
    zoom.setAttribute('aria-label', active ? 'Zoom out' : 'Zoom in');
    preview.scrollTo((preview.scrollWidth - preview.clientWidth) / 2, 0);
  }
  zoom.onclick = () => magnify(!preview.classList.contains('magnified'));
  preview.onclick = zoom.onclick;
  function show(n) {
    slide = (n + gallery.length) % gallery.length;
    const original = gallery[slide].querySelector('img');
    const image = new Image();
    image.alt = original.alt;
    image.src = original.currentSrc || original.src;
    preview.replaceChildren(image);
    preview.classList.toggle('mobile-shot', gallery[slide].classList.contains('device'));
    magnify(false);
    const label = gallery[slide].closest('figure')?.querySelector('strong').textContent || 'Mobile';
    dialog.querySelector('.pager span').textContent = label + ' · ' + (slide + 1) + ' / ' + gallery.length;
  }
  for (const link of document.querySelectorAll('.zoom')) {
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      gallery = Array.from(link.closest('section').querySelectorAll('.zoom'));
      show(gallery.indexOf(link));
      dialog.showModal();
    };
  }
  dialog.querySelector('.back').onclick = () => show(slide - 1);
  dialog.querySelector('.forward').onclick = () => show(slide + 1);
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target.matches('dialog, .viewer')) dialog.close();
  };
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(slide - 1);
    if (event.key === 'ArrowRight') show(slide + 1);
  };
})();
