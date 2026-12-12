// Wspólne pomocnicze funkcje danych
window.SECTIONS = [];
window.PROGS = { st: 'Stabilizacja bez galarety', pr: 'Premiere', tv: 'Topaz Video' };
function H(id, label, cat, box, what, when, set, kw, approx) {
  return { id: id, label: label, cat: cat, box: box, what: what, when: when || '', set: set || '', kw: kw || '', approx: !!approx };
}
function SEC(o) { window.SECTIONS.push(o); }
