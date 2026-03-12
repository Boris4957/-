const views = Array.from(document.querySelectorAll('[data-view]'));
const yearEl = document.getElementById('year');
const productsEl = document.getElementById('products');
const filtersForm = document.getElementById('filters-form');
const modal = document.getElementById('product-modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('product-image');
const modalTitle = document.getElementById('product-title');
const modalDesc = document.getElementById('product-desc');
const modalCategory = document.getElementById('product-category');
const modalFlavors = document.getElementById('product-flavors');
const modalCalories = document.getElementById('product-calories');
const modalSugar = document.getElementById('product-sugar');
const modalCaffeine = document.getElementById('product-caffeine');
const modalPrimary = document.getElementById('modal-primary');
const clearSearchBtn = document.getElementById('clear-search');

yearEl.textContent = new Date().getFullYear();

const products = [
  { id: 'spritz-citrus', name: 'Citrus Spritz', category: 'Sparkling Water', flavors: ['Citrus','Lime'], sugar: 'No Added', calories: 0, caffeine: 'No', price: 2.49, desc: 'Sparkling water with natural citrus oils and a bright lime finish.', image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=1200&auto=format&fit=crop' },
  { id: 'ginger-fizz', name: 'Ginger Fizz', category: 'Soda', flavors: ['Ginger','Spice'], sugar: 'Low', calories: 40, caffeine: 'No', price: 3.29, desc: 'Lightly sweet ginger soda with a warming bite and crisp bubbles.', image: 'https://images.unsplash.com/photo-1559628233-7095b3fd76b5?q=80&w=1200&auto=format&fit=crop' },
  { id: 'berry-blush', name: 'Berry Blush', category: 'Juice', flavors: ['Berry','Herbal'], sugar: 'Regular', calories: 120, caffeine: 'No', price: 4.99, desc: 'Cold-pressed strawberries and herbs for a bright, balanced sip.', image: 'https://images.unsplash.com/photo-1605977444516-c2b430fdf6f0?q=80&w=1200&auto=format&fit=crop' },
  { id: 'tropical-tide', name: 'Tropical Tide', category: 'Mocktail', flavors: ['Tropical','Citrus'], sugar: 'Regular', calories: 110, caffeine: 'No', price: 5.49, desc: 'Pineapple, passionfruit, and citrus shaken for a beachy pour.', image: 'https://images.unsplash.com/photo-1541976076758-3471e6c3e9b1?q=80&w=1200&auto=format&fit=crop' },
  { id: 'herbal-brew', name: 'Herbal Brew', category: 'Kombucha', flavors: ['Herbal','Ginger'], sugar: 'Low', calories: 60, caffeine: 'Yes', price: 4.49, desc: 'Herbal kombucha with ginger and green tea for a lively tang.', image: 'https://images.unsplash.com/photo-1533228100845-0816403868f4?q=80&w=1200&auto=format&fit=crop' },
  { id: 'citrus-coldbrew', name: 'Citrus Coldbrew', category: 'Tea/Coffee', flavors: ['Citrus'], sugar: 'No Added', calories: 10, caffeine: 'Yes', price: 3.99, desc: 'Cold brew with citrus zest and tonic for a crisp pick‑me‑up.', image: 'https://images.unsplash.com/photo-1447234862315-9cc3740b31f6?q=80&w=1200&auto=format&fit=crop' },
  { id: 'berry-kombu', name: 'Berry Kombu', category: 'Kombucha', flavors: ['Berry'], sugar: 'Low', calories: 55, caffeine: 'Yes', price: 4.79, desc: 'Berry‑forward kombucha with lively acidity and soft sweetness.', image: 'https://images.unsplash.com/photo-1585325701961-238544c1c75e?q=80&w=1200&auto=format&fit=crop' },
  { id: 'mint-mockito', name: 'Mint Mockito', category: 'Mocktail', flavors: ['Herbal','Citrus'], sugar: 'Low', calories: 45, caffeine: 'No', price: 5.99, desc: 'Lime and mint muddled with soda for a classic, alcohol‑free refresh.', image: 'https://images.unsplash.com/photo-1514364187800-8f6e0fa0dc28?q=80&w=1200&auto=format&fit=crop' },
  { id: 'orange-zest', name: 'Orange Zest', category: 'Juice', flavors: ['Citrus'], sugar: 'Regular', calories: 95, caffeine: 'No', price: 3.59, desc: 'Cold‑pressed orange with pulpy texture and vivid brightness.', image: 'https://images.unsplash.com/photo-1542444459-ad4a97b34f37?q=80&w=1200&auto=format&fit=crop' },
  { id: 'flora-spark', name: 'Flora Spark', category: 'Sparkling Water', flavors: ['Herbal'], sugar: 'No Added', calories: 0, caffeine: 'No', price: 2.69, desc: 'Botanical sparkling water with floral aromatics and dry finish.', image: 'https://images.unsplash.com/photo-1542691457-002bea0e8b79?q=80&w=1200&auto=format&fit=crop' }
];

const state = {
  view: 'home',
  search: '',
  filters: { category: new Set(), flavor: new Set(), sugar: '', caffeine: '' },
  sort: 'popular'
};

function setView(name) {
  state.view = name;
  document.getElementById('home').hidden = name !== 'home';
  document.getElementById('catalog').hidden = name !== 'catalog';
  document.getElementById('about').hidden = name !== 'about';
  document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.getAttribute('data-view') === name));
  if (name === 'catalog') render();
}

function toggleChip(chip) {
  const key = chip.getAttribute('data-filter');
  const val = chip.getAttribute('data-value');
  const s = state.filters[key];
  if (s.has(val)) s.delete(val); else s.add(val);
  chip.classList.toggle('active');
  render();
}

function applyFilters(items) {
  const q = state.search.trim().toLowerCase();
  let res = items.filter(p => {
    const qmatch = q ? (p.name.toLowerCase().includes(q) || p.flavors.join(' ').toLowerCase().includes(q)) : true;
    const catOk = state.filters.category.size ? state.filters.category.has(p.category) : true;
    const flavOk = state.filters.flavor.size ? p.flavors.some(f => state.filters.flavor.has(f)) : true;
    const sugarOk = state.filters.sugar ? p.sugar === state.filters.sugar : true;
    const cafOk = state.filters.caffeine ? p.caffeine === state.filters.caffeine : true;
    return qmatch && catOk && flavOk && sugarOk && cafOk;
  });
  if (state.sort === 'price-asc') res.sort((a,b)=>a.price-b.price);
  else if (state.sort === 'price-desc') res.sort((a,b)=>b.price-a.price);
  else if (state.sort === 'calories-asc') res.sort((a,b)=>a.calories-b.calories);
  else if (state.sort === 'calories-desc') res.sort((a,b)=>b.calories-a.calories);
  else res = res;
  return res;
}

function cardTemplate(p) {
  const flavors = p.flavors.join(', ');
  const el = document.createElement('article');
  el.className = 'card';
  el.tabIndex = 0;
  el.innerHTML =
    `<img loading="lazy" src="${p.image}" alt="${p.name}">
     <div class="card-body">
       <div class="card-title"><span>${p.name}</span><span class="price">$${p.price.toFixed(2)}</span></div>
       <div class="meta">
         <span class="pill">${p.category}</span>
         <span>${flavors}</span>
         <span>${p.calories} cal</span>
         <span>${p.sugar} sugar</span>
         <span>${p.caffeine} caffeine</span>
       </div>
       <div class="actions">
         <button class="btn btn-primary" data-action="view" data-id="${p.id}">View</button>
         <button class="btn btn-ghost" data-action="wish" data-id="${p.id}">Wishlist</button>
       </div>
     </div>`;
  el.addEventListener('click', e => {
    const target = e.target.closest('button[data-action="view"]');
    if (target) openModal(p);
  });
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter') openModal(p);
  });
  return el;
}

function render() {
  const items = applyFilters(products);
  productsEl.innerHTML = '';
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.innerHTML = `<div class="card-body"><div>No matching drinks.</div></div>`;
    productsEl.appendChild(empty);
    return;
  }
  items.forEach(p => productsEl.appendChild(cardTemplate(p)));
}

function openModal(p) {
  modalImage.src = p.image;
  modalImage.alt = p.name;
  modalTitle.textContent = p.name;
  modalDesc.textContent = p.desc;
  modalCategory.textContent = p.category;
  modalFlavors.textContent = p.flavors.join(', ');
  modalCalories.textContent = `${p.calories} cal`;
  modalSugar.textContent = `${p.sugar} sugar`;
  modalCaffeine.textContent = `${p.caffeine} caffeine`;
  modal.showModal();
  modalPrimary.onclick = () => {
    modal.close();
  };
}

modalClose.addEventListener('click', () => modal.close());
modal.addEventListener('click', e => {
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
});
modal.addEventListener('keydown', e => {
  if (e.key === 'Escape') modal.close();
});

clearSearchBtn.addEventListener('click', () => {
  const el = document.getElementById('search');
  el.value = '';
  state.search = '';
  render();
});

document.getElementById('search').addEventListener('input', e => {
  state.search = e.target.value;
  render();
});
document.getElementById('sugar').addEventListener('change', e => {
  state.filters.sugar = e.target.value;
  render();
});
document.getElementById('caffeine').addEventListener('change', e => {
  state.filters.caffeine = e.target.value;
  render();
});
document.getElementById('sort').addEventListener('change', e => {
  state.sort = e.target.value;
  render();
});

Array.from(document.querySelectorAll('.chip')).forEach(chip => {
  chip.addEventListener('click', () => toggleChip(chip));
});

Array.from(document.querySelectorAll('.nav-link, .hero a[data-view]')).forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const name = a.getAttribute('data-view');
    setView(name);
    const el = document.getElementById(name);
    if (el) el.focus();
  });
});

document.querySelector('.to-top').addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

setView('home');
