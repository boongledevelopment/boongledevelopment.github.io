const FALLBACK_PLUGINS = [
  {
    id: 'boongleauth',
    name: 'BoongleAuth',
    version: 'v1.0.0',
    mcVersions: '1.18 – 1.21.x+',
    category: 'Security',
    accent: '#38BDF8',
    tagline: 'Full authentication system with AES-256-GCM encrypted database storage, optional blindness, and smart config auto-updating.',
    highlights: [
      'PBKDF2-HMAC-SHA256 password hashing + AES-256-GCM encrypted SQLite/MySQL storage',
      'Optional join blindness, auth spawn & location restore, and IP session auto-login',
      'Comment-preserving config auto-updater & live /boongleauth reload',
      '100% configurable white & sky-blue theme with hex color support'
    ],
    commands: ['/register <pw> <pw>', '/login <pw>', '/logout', '/boongleauth reload'],
    repoUrl: 'https://github.com/boongledevelopment/BoongleAuth',
    releaseUrl: 'https://github.com/boongledevelopment/BoongleAuth/releases/tag/v1.0.0'
  },
  {
    id: 'boonglevaults',
    name: 'BoongleVaults',
    version: 'v1.0.1',
    mcVersions: '1.18 – 1.21.x+',
    category: 'Storage',
    accent: '#22C55E',
    tagline: 'Up to 99,999 54-slot player vaults with LuckPerms limits, paginated selector GUI, item blacklist, and SQLite/MySQL cross-server sync.',
    highlights: [
      'Up to 99,999 54-slot vaults per player (SQLite & MySQL/MariaDB sync)',
      '54-slot /pv selector GUI with Back/Next pagination & live item counts',
      'LuckPerms group & user limits (boonglevaults.amount.<n>) + unlimited for OPs',
      'Configurable item blacklist (*_SHULKER_BOX) & full custom item preservation'
    ],
    commands: ['/pv', '/pv <1-99999>', '/boonglevaults reload', '/boonglevaults reset <player>'],
    repoUrl: 'https://github.com/boongledevelopment/BoongleVaults',
    releaseUrl: 'https://github.com/boongledevelopment/BoongleVaults/releases/tag/v1.0.1'
  },
  {
    id: 'boongleenchants',
    name: 'BoongleEnchants',
    version: 'v1.0.0',
    mcVersions: '1.18 – 1.21.x+',
    category: 'Gameplay',
    accent: '#A855F7',
    tagline: 'Overrides vanilla & EssentialsX /enchant with unlimited enchantment levels (e.g. 5000) and adds the custom Radius area-mining enchantment.',
    highlights: [
      'Overrides /enchant, /minecraft:enchant, and /essentials:enchant',
      'Unlimited vanilla enchantment levels (e.g. /enchant sharpness 5000)',
      'Custom Radius enchant: Lv 1 = 2x2, Lv 2 = 3x3, ..., up to Lv 15 (16x16)',
      'Displays in the item\'s enchantment list with vanilla gray & glint'
    ],
    commands: ['/enchant [player] <enchant> [level]', '/enchant radius <1-15>', '/boongleenchants reload'],
    repoUrl: 'https://github.com/boongledevelopment/BoongleEnchants',
    releaseUrl: 'https://github.com/boongledevelopment/BoongleEnchants/releases/tag/v1.0.0'
  },
  {
    id: 'boonglestacker',
    name: 'BoongleStacker',
    version: 'v1.0.1',
    mcVersions: '1.18 – 1.21.x+',
    category: 'Performance',
    accent: '#FACC15',
    tagline: 'Item and mob stacking with floating holograms, custom-named item support (2x &e&lBOOSTER), and configurable health & loot multipliers.',
    highlights: [
      'Stacks ground items beyond 64 with floating holograms (3x Diamond)',
      'Preserves custom item names & colors (e.g. 2x &e&lBOOSTER)',
      'Stacks command-spawned mobs (3x Zombie) with toggleable manual spawns, health & loot',
      'Live /boonglestacker toggle <items|mobs> & /boonglestacker reload'
    ],
    commands: ['/boonglestacker reload', '/boonglestacker toggle items', '/boonglestacker toggle mobs'],
    repoUrl: 'https://github.com/boongledevelopment/BoongleStacker',
    releaseUrl: 'https://github.com/boongledevelopment/BoongleStacker/releases/tag/v1.0.1'
  },
  {
    id: 'boonglescoreboard',
    name: 'BoongleScoreboard',
    version: 'v1.0.0',
    mcVersions: '1.18 – 1.21.x+',
    category: 'Visual',
    accent: '#F97316',
    tagline: 'Flicker-free sidebar scoreboard with orange accent theme, custom resource-pack Unicode title support, toggleable numbers, and PlaceholderAPI.',
    highlights: [
      'Flicker-free per-player sidebar with animated & custom resource-pack titles',
      'Toggleable sidebar numbers (1, 2, 3...) via config or /sb togglenumbers',
      'PlaceholderAPI support (%...%) with clean placeholder-free default config',
      'Comment-preserving config auto-updater & live /sb reload'
    ],
    commands: ['/sb toggle', '/sb togglenumbers', '/sb reload'],
    repoUrl: 'https://github.com/boongledevelopment/BoongleScoreboard',
    releaseUrl: 'https://github.com/boongledevelopment/BoongleScoreboard/releases/tag/v1.0.0'
  },
  {
    id: 'boonglevouchers',
    name: 'BoongleVouchers',
    version: 'v1.0.0',
    mcVersions: '1.18 – 1.21.x+',
    category: 'Gameplay',
    accent: '#EF4444',
    tagline: 'Persistent redeemable vouchers with per-voucher .yml files, console/player commands, direct items, enchantments, and circle firework effects.',
    highlights: [
      'Persistent across restarts via PersistentDataContainer',
      'Per-voucher .yml files in vouchers/ with 2 default examples',
      'Console/player commands (%player%), direct items & enchanted books',
      'Configurable circle firework effect & live /voucher reload'
    ],
    commands: ['/voucher give <player> <voucher> [amount]', '/voucher list', '/voucher reload'],
    repoUrl: 'https://github.com/boongledevelopment/BoongleVouchers',
    releaseUrl: 'https://github.com/boongledevelopment/BoongleVouchers/releases/tag/v1.0.0'
  }
];

let allPlugins = [];
let activeCategory = 'All';
let searchQuery = '';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPlugins() {
  const grid = document.getElementById('pluginGrid');
  const q = searchQuery.trim().toLowerCase();

  const filtered = allPlugins.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = [p.name, p.tagline, p.category, ...p.highlights, ...p.commands].join(' ').toLowerCase();
    return haystack.includes(q);
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state">No plugins match your current filter.</div>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="plugin-card" style="--card-accent: ${escapeHtml(p.accent)}">
      <div class="card-top">
        <h3 class="card-title">${escapeHtml(p.name)}</h3>
        <div class="badges">
          <span class="badge badge-version">${escapeHtml(p.version)}</span>
          <span class="badge">${escapeHtml(p.mcVersions)}</span>
        </div>
      </div>
      <p class="card-tagline">${escapeHtml(p.tagline)}</p>
      <ul class="highlights">
        ${p.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
      </ul>
      <div class="commands-box">
        ${p.commands.map(c => `<span class="cmd-chip">${escapeHtml(c)}</span>`).join('')}
      </div>
      <div class="card-actions">
        <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener" class="card-btn card-btn-repo">GitHub Repo</a>
        <a href="${escapeHtml(p.releaseUrl)}" target="_blank" rel="noopener" class="card-btn card-btn-jar">Download ${escapeHtml(p.version)}</a>
      </div>
    </article>
  `).join('');
}

async function init() {
  try {
    const res = await fetch('plugins.json', { cache: 'no-store' });
    allPlugins = res.ok ? await res.json() : FALLBACK_PLUGINS;
  } catch {
    allPlugins = FALLBACK_PLUGINS;
  }

  renderPlugins();

  document.getElementById('searchInput').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderPlugins();
  });

  document.getElementById('filterPills').addEventListener('click', e => {
    const btn = e.target.closest('.pill');
    if (!btn) return;
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderPlugins();
  });
}

init();
