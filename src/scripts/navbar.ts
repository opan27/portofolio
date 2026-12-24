// Menu HP (buka/tutup, Escape) dan penanda section yang sedang dibaca.
const bar = document.querySelector<HTMLElement>('[data-navbar]');

if (bar) {
  const burger = bar.querySelector<HTMLButtonElement>('.burger')!;
  const sheet = bar.querySelector<HTMLElement>('.sheet')!;

  const setOpen = (open: boolean) => {
    sheet.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  bar.querySelectorAll('[data-close]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      burger.focus();
    }
  });

  // Urutan cek: Journey dan What I do ada setelah About, jadi About tetap menyala;
  // stuck payment ada setelah Experience, jadi Experience tetap menyala.
  const ids = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];
  const links = bar.querySelectorAll<HTMLAnchorElement>('[data-spy]');
  let current = '';
  let queued = false;

  const spy = () => {
    queued = false;
    let at = '';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 180) at = id;
    }
    if (at === current) return;
    current = at;
    links.forEach((a) => {
      if (a.dataset.spy === at) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  addEventListener(
    'scroll',
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(spy);
      }
    },
    { passive: true },
  );
  spy();
}
