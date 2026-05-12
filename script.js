/* ============================================================
   NETFLIX HOMEPAGE CLONE — script.js
   ============================================================ */

// ============================================================
// DATA
// ============================================================

const shows = [
  { title: 'Wednesday',      img: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&q=70', match: 95, year: 2022 },
  { title: 'The Crown',      img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=70', match: 91, year: 2023 },
  { title: 'Squid Game',     img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=70', match: 98, year: 2021 },
  { title: 'Ozark',          img: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=70', match: 93, year: 2022 },
  { title: 'Dark',           img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=70', match: 97, year: 2020 },
  { title: 'Money Heist',    img: 'https://images.unsplash.com/photo-1580130038462-0b2f41c1d616?w=400&q=70', match: 94, year: 2021 },
  { title: 'The Witcher',    img: 'https://images.unsplash.com/photo-1559628129-67cf63b72248?w=400&q=70', match: 88, year: 2023 },
  { title: 'Black Mirror',   img: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&q=70', match: 90, year: 2023 },
  { title: 'Peaky Blinders', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=70', match: 96, year: 2022 },
  { title: 'You',            img: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&q=70', match: 87, year: 2023 },
];

const movies = [
  { title: 'The Gray Man',                   img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=70', match: 89, year: 2022 },
  { title: 'Glass Onion',                    img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=70', match: 93, year: 2022 },
  { title: 'All Quiet on the Western Front', img: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&q=70', match: 95, year: 2022 },
  { title: 'The Irishman',                   img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=70', match: 91, year: 2019 },
  { title: 'Roma',                           img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=70', match: 97, year: 2018 },
  { title: 'Marriage Story',                 img: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&q=70', match: 94, year: 2019 },
  { title: 'Enola Holmes',                   img: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&q=70', match: 86, year: 2022 },
  { title: 'The Platform',                   img: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=400&q=70', match: 88, year: 2019 },
];

const continueData = [
  { title: 'Stranger Things S4', img: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&q=70', progress: 62 },
  { title: 'Wednesday S1 E7',    img: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&q=70', progress: 35 },
  { title: 'Dark S3 E4',         img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=70', progress: 78 },
  { title: 'Ozark S4 E2',        img: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=70', progress: 20 },
];

const heroes = [
  {
    bg: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1920&q=80',
    title: 'Stranger Things',
    desc: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one very strange little girl.',
    match: '97', year: '2022', rating: 'TV-14', seasons: '4 Seasons',
    genres: ['Sci-Fi', 'Horror', 'Drama', 'Mystery']
  },
  {
    bg: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80',
    title: 'Dark',
    desc: 'A missing child sets off a chain of events that leads to the uncovering of a time travel conspiracy spanning several generations in a German town.',
    match: '98', year: '2020', rating: 'TV-MA', seasons: '3 Seasons',
    genres: ['Sci-Fi', 'Mystery', 'Thriller']
  },
  {
    bg: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=1920&q=80',
    title: 'Wednesday',
    desc: 'Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and enemies — at Nevermore Academy.',
    match: '95', year: '2022', rating: 'TV-14', seasons: '2 Seasons',
    genres: ['Comedy', 'Horror', 'Mystery']
  },
];


// ============================================================
// CARD BUILDER HELPERS
// ============================================================

function buildCard(show) {
  return `
    <div class="card" onclick="showToast('Playing ${show.title}...')">
      <img class="card-img" src="${show.img}" alt="${show.title}" loading="lazy"
        onerror="this.style.background='linear-gradient(135deg,#222,#444)';this.style.height='100%'">
      <div class="card-overlay">
        <div class="card-title">${show.title}</div>
        <div class="card-actions">
          <div class="icon-btn play-btn" onclick="event.stopPropagation();showToast('Playing ${show.title}...')">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="black"><polygon points="5,3 19,12 5,21"/></svg>
          </div>
          <div class="icon-btn" onclick="event.stopPropagation();showToast('Added to My List!')">
            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </div>
          <div class="icon-btn" onclick="event.stopPropagation();showToast('Liked!')">
            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3z"/>
              <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
            </svg>
          </div>
          <div class="icon-btn" style="margin-left:auto" onclick="event.stopPropagation();showToast('More info...')">
            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </div>
        <div class="card-match">${show.match}% Match · ${show.year}</div>
      </div>
    </div>`;
}

function buildContinueCard(show) {
  return `
    <div class="card wide" onclick="showToast('Resuming ${show.title}...')">
      <img class="card-img" src="${show.img}" alt="${show.title}" loading="lazy"
        onerror="this.style.background='linear-gradient(135deg,#222,#444)'">
      <div class="card-overlay">
        <div class="card-title">${show.title}</div>
        <div class="card-actions">
          <div class="icon-btn play-btn" onclick="event.stopPropagation();showToast('Resuming...')">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="black"><polygon points="5,3 19,12 5,21"/></svg>
          </div>
          <div class="icon-btn" onclick="event.stopPropagation();showToast('Removed from list')">
            <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6m4-6v6"/><path d="M9 6V4h6v2"/>
            </svg>
          </div>
        </div>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width:${show.progress}%"></div>
      </div>
    </div>`;
}

function buildNumberedCard(show, num) {
  return `
    <div class="card numbered" onclick="showToast('Playing ${show.title}...')">
      <div class="card-number">${num}</div>
      <div class="card-inner" style="position:relative;overflow:hidden;border-radius:4px">
        <img class="card-img" src="${show.img}" alt="${show.title}" loading="lazy"
          onerror="this.style.background='linear-gradient(135deg,#222,#444)'">
        <div class="card-overlay">
          <div class="card-title">${show.title}</div>
          <div class="card-actions">
            <div class="icon-btn play-btn">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="black"><polygon points="5,3 19,12 5,21"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}


// ============================================================
// POPULATE ALL ROWS
// ============================================================

function populateRows() {
  document.getElementById('continueTrack').innerHTML  = continueData.map(buildContinueCard).join('');
  document.getElementById('trendingTrack').innerHTML  = shows.map(buildCard).join('');
  document.getElementById('top10Track').innerHTML     = shows.slice(0, 10).map((s, i) => buildNumberedCard(s, i + 1)).join('');
  document.getElementById('newTrack').innerHTML       = movies.map(buildCard).join('');
  document.getElementById('awardsTrack').innerHTML    = [...movies.slice(3), ...shows.slice(0, 4)].map(buildCard).join('');
}


// ============================================================
// ROW SCROLLING
// ============================================================

const rowOffsets = {};

function scrollRow(rowId, dir) {
  const wrapper      = document.getElementById(rowId);
  const track        = wrapper.querySelector('.cards-track');
  const cardWidth    = wrapper.querySelector('.card').offsetWidth + 6;
  const visibleCount = Math.floor(wrapper.offsetWidth / cardWidth);
  const step         = cardWidth * visibleCount;
  const maxScroll    = track.scrollWidth - wrapper.offsetWidth;

  rowOffsets[rowId] = rowOffsets[rowId] || 0;
  rowOffsets[rowId] += dir * step;
  rowOffsets[rowId] = Math.max(0, Math.min(rowOffsets[rowId], maxScroll));
  track.style.transform = `translateX(-${rowOffsets[rowId]}px)`;
}


// ============================================================
// NAVBAR — scroll effect
// ============================================================

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});


// ============================================================
// MORE INFO MODAL
// ============================================================

function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}


// ============================================================
// SEARCH BAR TOGGLE
// ============================================================

document.getElementById('searchToggle').addEventListener('click', () => {
  const bar    = document.getElementById('searchBar');
  const icon   = document.getElementById('searchToggle');
  const isOpen = bar.style.display !== 'none';

  bar.style.display  = isOpen ? 'none' : 'flex';
  icon.style.display = isOpen ? 'flex' : 'none';
  if (!isOpen) bar.querySelector('input').focus();
});


// ============================================================
// CATEGORY TABS
// ============================================================

function setTab(btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  showToast(`Showing: ${btn.textContent}`);
}


// ============================================================
// TOAST NOTIFICATION
// ============================================================

let toastTimer;

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}


// ============================================================
// HERO AUTO-ROTATE
// ============================================================

let heroIdx = 0;

function rotateHero() {
  heroIdx = (heroIdx + 1) % heroes.length;
  const h = heroes[heroIdx];

  document.querySelector('.hero-bg').style.backgroundImage   = `url('${h.bg}')`;
  document.querySelector('.hero-title').textContent          = h.title;
  document.querySelector('.hero-desc').textContent           = h.desc;
  document.querySelector('.match').textContent               = `${h.match}% Match`;
  document.querySelector('.year').textContent                = h.year;
  document.querySelector('.rating').textContent              = h.rating;
  document.querySelector('.duration').textContent            = h.seasons;
  document.querySelector('.hero-genres').innerHTML           =
    h.genres.map(g => `<span class="genre-pill">${g}</span>`).join('');
}

setInterval(rotateHero, 8000);


// ============================================================
// INIT
// ============================================================

populateRows();