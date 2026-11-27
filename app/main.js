// Nusantara Data — router and app state. Hash routes (#/home, #/population,
// #/economy, #/regions, #/wellbeing); state lives in one object so the year
// picker, chart toggles and table controls stay consistent across pages.

import { viewHome, viewPopulation, viewEconomy, viewRegions, viewWellbeing, mount } from './views.js';

const ROUTES = {
  home: { view: viewHome, title: 'Overview' },
  population: { view: viewPopulation, title: 'Population' },
  economy: { view: viewEconomy, title: 'Economy' },
  regions: { view: viewRegions, title: 'Regions' },
  wellbeing: { view: viewWellbeing, title: 'Health & Education' },
};

const state = {
  year: 2024,
  chartType: 'donut', // population age chart; economy reuses it ('bars' | 'donut')
  query: '',
  island: 'All',
  sortKey: 'pop',
  sortDir: 'desc',
  selected: null,
};

const app = document.getElementById('app');

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return ROUTES[hash] ? hash : 'home';
}

function render(keepSearch = false) {
  const route = currentRoute();
  const queryBefore = keepSearch ? state.query : null;
  app.innerHTML = ROUTES[route].view(state);
  document.title = `${ROUTES[route].title} — Nusantara Data`;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
  mount(route, state, render);
  if (keepSearch) {
    const search = document.getElementById('region-search');
    if (search) {
      search.focus();
      search.setSelectionRange(search.value.length, search.value.length);
    }
  }
  if (queryBefore !== null) state.query = queryBefore;
}

// Mobile menu toggle.
const toggle = document.getElementById('nav-toggle');
const nav = document.getElementById('main-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') nav.classList.remove('open');
});

window.addEventListener('hashchange', () => render());
render();
