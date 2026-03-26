const ICONS = {
  cloud: '\u2601\ufe0f',
  server: '\ud83d\udda5\ufe0f',
  store: '\ud83c\udfea',
  cpu: '\ud83d\udcbb',
  zap: '\u26a1',
  wrench: '\ud83d\udd27'
};

let data = null;
let activeCategory = 'all';
let searchQuery = '';

async function init() {
  const res = await fetch('data/providers.json');
  data = await res.json();
  document.getElementById('lastUpdated').textContent = data.lastUpdated;
  renderCategoryFilters();
  render();

  document.getElementById('search').addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    render();
  });
}

function renderCategoryFilters() {
  const container = document.getElementById('categoryFilters');
  let html = '<button class="cat-btn active" data-cat="all">All</button>';
  for (const cat of data.categories) {
    html += `<button class="cat-btn" data-cat="${cat.id}">${ICONS[cat.icon] || ''} ${cat.name}</button>`;
  }
  container.innerHTML = html;

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    container.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
}

function getPriceTier(priceRange) {
  if (!priceRange) return '';
  const lower = priceRange.toLowerCase();
  if (lower.includes('free')) return 'free';
  const match = lower.match(/\$?([\d,.]+)/);
  if (!match) return '';
  const val = parseFloat(match[1].replace(',', ''));
  if (val >= 500) return 'enterprise';
  if (val >= 100) return 'premium';
  return '';
}

function filterProviders() {
  return data.providers.filter(p => {
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (searchQuery) {
      const searchable = [
        p.name, p.priceRange, p.location, p.highlights,
        ...(p.features || [])
      ].join(' ').toLowerCase();
      if (!searchable.includes(searchQuery)) return false;
    }
    return true;
  });
}

function render() {
  const filtered = filterProviders();
  const container = document.getElementById('categories');

  document.getElementById('stats').textContent =
    `Showing ${filtered.length} of ${data.providers.length} providers`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No providers found</h3>
        <p>Try adjusting your search or filter criteria.</p>
      </div>`;
    return;
  }

  // Group by category
  const grouped = {};
  for (const p of filtered) {
    if (!grouped[p.category]) grouped[p.category] = [];
    grouped[p.category].push(p);
  }

  let html = '';
  for (const cat of data.categories) {
    const providers = grouped[cat.id];
    if (!providers || providers.length === 0) continue;

    html += `
      <section class="category-section">
        <div class="category-header">
          <div class="category-icon">${ICONS[cat.icon] || ''}</div>
          <h2>${cat.name}</h2>
          <span class="cat-count">${providers.length} provider${providers.length !== 1 ? 's' : ''}</span>
        </div>
        <p class="category-desc">${cat.description}</p>
        <div class="providers-grid">
          ${providers.map(renderCard).join('')}
        </div>
      </section>`;
  }

  container.innerHTML = html;
}

function renderCard(p) {
  const tier = getPriceTier(p.priceRange);
  const nameHtml = p.website
    ? `<a href="${p.website}" target="_blank" rel="noopener">${p.name}</a>`
    : p.name;

  const featuresHtml = (p.features || []).slice(0, 5)
    .map(f => `<span class="feature-tag">${escapeHtml(f)}</span>`)
    .join('');

  return `
    <div class="provider-card">
      <div class="card-top">
        <div class="provider-name">${nameHtml}</div>
        <span class="price-badge ${tier}">${escapeHtml(p.priceRange || 'Contact')}</span>
      </div>
      <div class="card-meta">
        <span>${escapeHtml(p.location || 'N/A')}</span>
        <span>${escapeHtml(p.pricingModel || '')}</span>
        ${p.launchChannel ? `<span>${escapeHtml(p.launchChannel)}</span>` : ''}
      </div>
      ${p.highlights ? `<p class="card-highlight">${escapeHtml(p.highlights)}</p>` : ''}
      <div class="features-list">${featuresHtml}</div>
    </div>`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

init();
