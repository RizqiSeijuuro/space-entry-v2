// journal.js — one job: the Survey Log panel — append a discovery entry's DOM node and keep
// the panel scrolled to its newest entry. No scan logic or game state lives here.

export class Journal {
  constructor(listEl, emptyEl) {
    this.listEl = listEl;
    this.emptyEl = emptyEl;
    this.count = 0;
  }

  addEntry(site) {
    if (this.emptyEl) this.emptyEl.style.display = 'none';
    const entry = document.createElement('li');
    entry.className = 'journal-entry';
    const head = document.createElement('div');
    head.className = 'journal-entry-head';
    head.textContent = `${site.name} — ${site.kind}`;
    const body = document.createElement('div');
    body.className = 'journal-entry-body';
    body.textContent = site.discovery;
    const reward = document.createElement('div');
    reward.className = 'journal-entry-reward';
    reward.textContent = site.rewardLabel;
    entry.append(head, body, reward);
    this.listEl.prepend(entry);
    this.count++;
  }
}
