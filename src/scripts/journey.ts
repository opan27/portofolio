// Memilih tangga journey mengganti isi kotak detail.
const steps = [...document.querySelectorAll<HTMLButtonElement>('[data-journey] .step')];
const detail = document.querySelector<HTMLElement>('[data-journey-detail]');

if (detail) {
  const field = (name: string) => detail.querySelector<HTMLElement>(`[data-d="${name}"]`)!;
  const role = field('role');
  const when = field('when');
  const text = field('text');

  steps.forEach((btn) => {
    btn.addEventListener('click', () => {
      steps.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      role.textContent = btn.dataset.role ?? '';
      when.textContent = btn.dataset.when ?? '';
      text.textContent = btn.dataset.text ?? '';
    });
  });
}
