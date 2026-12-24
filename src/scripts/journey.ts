// Memilih tangga journey mengganti isi kotak detail.
// Laptop: kotak tetap di bawah kelima tangga. HP: kotak muncul tepat di bawah
// pekerjaan yang diketuk, dan ketuk sekali lagi untuk menutup (seperti FAQ).
const steps = [...document.querySelectorAll<HTMLButtonElement>('[data-journey] .step')];
const list = document.querySelector<HTMLElement>('[data-journey]');
const detail = document.querySelector<HTMLElement>('[data-journey-detail]');

if (list && detail) {
  const field = (name: string) => detail.querySelector<HTMLElement>(`[data-d="${name}"]`)!;
  const role = field('role');
  const when = field('when');
  const text = field('text');
  // Sama dengan batas @media di Journey.astro
  const mobile = window.matchMedia('(max-width: 760px)');
  let selected = steps.find((b) => b.getAttribute('aria-pressed') === 'true') ?? steps[0]!;
  let open = true;

  const render = () => {
    const isMobile = mobile.matches;
    // Di laptop selalu ada satu yang terpilih
    if (!isMobile) open = true;
    steps.forEach((b) => {
      const active = b === selected && open;
      b.setAttribute('aria-pressed', String(active));
      if (isMobile) b.setAttribute('aria-expanded', String(active));
      else b.removeAttribute('aria-expanded');
    });
    role.textContent = selected.dataset.role ?? '';
    when.textContent = selected.dataset.when ?? '';
    text.textContent = selected.dataset.text ?? '';
    detail.hidden = !open;
    (isMobile ? selected : list).after(detail);
  };

  steps.forEach((btn) => {
    btn.addEventListener('click', () => {
      const before = btn.getBoundingClientRect().top;
      open = !(mobile.matches && open && btn === selected);
      selected = btn;
      render();
      // Kotak di atas yang tertutup tidak boleh menggeser tombol yang baru diketuk
      const shift = btn.getBoundingClientRect().top - before;
      if (shift) window.scrollBy({ top: shift, behavior: 'instant' });
    });
  });

  mobile.addEventListener('change', render);
  render();
}
