// Tombol Investigate di tabel rekonsiliasi: perbaiki baris, hitung ulang total, tampilkan penyebab.
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');

const root = document.querySelector<HTMLElement>('[data-recon]');

if (root) {
  const systemTotal = Number(root.dataset.system);
  const startPartner = Number(root.dataset.partner);
  const rows = [...root.querySelectorAll<HTMLTableRowElement>('tr[data-row]')];
  const totalCell = root.querySelector<HTMLElement>('[data-total]')!;
  const diffCell = root.querySelector<HTMLElement>('[data-diff]')!;
  const note = root.querySelector<HTMLElement>('[data-note]')!;
  const reset = root.querySelector<HTMLButtonElement>('[data-reset]')!;
  const startNote = note.textContent ?? '';
  const offBy = (diffCell.textContent ?? '').replace(/[\d,]+$/, '');

  // Simpan isi awal kolom Partner untuk tombol reset
  const original = rows.map((tr) => tr.querySelector('[data-partner-cell]')!.textContent ?? '');
  const fixed = new Set<HTMLTableRowElement>();

  const update = (last?: HTMLTableRowElement) => {
    const partner = startPartner + [...fixed].reduce((s, tr) => s + Number(tr.dataset.delta), 0);
    totalCell.textContent = fmt(partner);
    diffCell.textContent = offBy + fmt(systemTotal - partner);
    reset.hidden = fixed.size === 0;
    if (last) {
      const done = fixed.size === rows.length;
      note.textContent = (last.dataset.cause ?? '') + (done ? note.dataset.allDone : note.dataset.oneMore);
    } else {
      note.textContent = startNote;
    }
  };

  rows.forEach((tr) => {
    const btn = tr.querySelector<HTMLButtonElement>('.investigate')!;
    const matched = tr.querySelector<HTMLElement>('strong')!;
    const cell = tr.querySelector<HTMLElement>('[data-partner-cell]')!;

    btn.addEventListener('click', () => {
      fixed.add(tr);
      cell.textContent = fmt(Number(tr.dataset.fixedPartner));
      btn.hidden = true;
      matched.hidden = false;
      update(tr);
      // Fokus pindah ke Investigate berikutnya, atau ke Start over kalau sudah beres semua
      const next = rows.find((r) => !fixed.has(r))?.querySelector<HTMLButtonElement>('.investigate');
      (next ?? reset).focus();
    });
  });

  reset.addEventListener('click', () => {
    rows.forEach((tr, i) => {
      tr.querySelector<HTMLElement>('[data-partner-cell]')!.textContent = original[i];
      tr.querySelector<HTMLButtonElement>('.investigate')!.hidden = false;
      tr.querySelector<HTMLElement>('strong')!.hidden = true;
    });
    fixed.clear();
    update();
    rows[0]?.querySelector<HTMLButtonElement>('.investigate')?.focus();
  });
}
