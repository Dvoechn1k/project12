// ===== 1. БАЗА ДАННЫХ ТОВАРОВ (ХРАНИТСЯ ТОЛЬКО В JS) =====
const productsData = [
  {
    id: 1,
    title: 'SoundMax Studio Pro',
    category: 'наушники',
    categoryLabel: 'Наушники',
    price: 12990,
    desc: 'Полноразмерные наушники с активным шумоподавлением и автономностью до 40 часов.',
    specsAutonomy: 'До 40 ч / Bluetooth 5.3',
    specsBuild: 'Матовый алюминий, ANC',
    inStock: true,
    image: 'assets/images/prod-1.webp'
  },
  {
    id: 2,
    title: 'ChronoFit Ultra 2',
    category: 'смарт-часы',
    categoryLabel: 'Смарт-часы',
    price: 18500,
    desc: 'Титановый корпус, двухчастотный GPS, защита 10 ATM и экран высокой яркости.',
    specsAutonomy: 'До 14 дней / GPS + NFC',
    specsBuild: 'Титан Grade 5, 10 ATM',
    inStock: true,
    image: 'assets/images/prod-2.webp'
  },
  {
    id: 3,
    title: 'AirBeats Lite TWS',
    category: 'наушники',
    categoryLabel: 'Наушники',
    price: 4990,
    desc: 'Лёгкие беспроводные наушники с быстрой зарядкой USB-C и влагозащитой IPX4.',
    specsAutonomy: 'До 24 ч с кейсом / USB-C',
    specsBuild: 'Поликарбонат, IPX4',
    inStock: true,
    image: 'assets/images/prod-3.webp'
  },
  {
    id: 4,
    title: 'PowerBank MagSafe 10K',
    category: 'аксессуары',
    categoryLabel: 'Аксессуары',
    price: 3200,
    desc: 'Магнитный внешний аккумулятор 10 000 мАч в тонком алюминиевом корпусе.',
    specsAutonomy: '10 000 мАч / PD 20W',
    specsBuild: 'Фрезерованный алюминий',
    inStock: true,
    image: 'assets/images/prod-4.webp'
  },
  {
    id: 5,
    title: 'PulseBand Active',
    category: 'смарт-часы',
    categoryLabel: 'Смарт-часы',
    price: 3790,
    desc: 'Спортивный браслет с AMOLED-дисплеем 1.6", мониторингом сна и пульсоксиметром.',
    specsAutonomy: 'До 10 дней / Bluetooth 5.2',
    specsBuild: 'Анодированный сплав, AMOLED',
    inStock: true,
    image: 'assets/images/prod-5.webp'
  },
  {
    id: 6,
    title: 'GaN Charger 65W Trio',
    category: 'аксессуары',
    categoryLabel: 'Аксессуары',
    price: 2890,
    desc: 'Компактное сетевое зарядное устройство на 3 порта с поддержкой Power Delivery.',
    specsAutonomy: '2×USB-C + 1×USB-A / 65 Вт',
    specsBuild: 'Огнеупорный корпус, контроль T°',
    inStock: true,
    image: 'assets/images/prod-6.webp'
  },
  {
    id: 7,
    title: 'SonicBass Gaming 7.1',
    category: 'наушники',
    categoryLabel: 'Наушники',
    price: 6490,
    desc: 'Игровая гарнитура со съёмным микрофоном, объёмным звуком 7.1 и стальным оголовьем.',
    specsAutonomy: 'Кабель 2.2 м / USB + Jack 3.5',
    specsBuild: 'Стальное оголовье, микрофон',
    inStock: false,
    image: 'assets/images/prod-1.webp'
  },
  {
    id: 8,
    title: 'ClassicWatch Steel',
    category: 'смарт-часы',
    categoryLabel: 'Смарт-часы',
    price: 14200,
    desc: 'Классические умные часы из хирургической стали с сапфировым стеклом и беспроводной зарядкой.',
    specsAutonomy: 'До 7 дней / Qi-зарядка',
    specsBuild: 'Сталь 316L, сапфир, IP68',
    inStock: false,
    image: 'assets/images/prod-2.webp'
  }
];

let cart = [];
let activeCategory = 'all';

// ===== 2. ПОИСК DOM-ЭЛЕМЕНТОВ =====
const productsGrid = document.querySelector('#productsGrid');
const visibleProductsCount = document.querySelector('#visibleProductsCount');
const searchInput = document.querySelector('#searchInput');
const maxPriceInput = document.querySelector('#maxPriceInput');
const categoryTabsContainer = document.querySelector('#categoryTabs');

const themeToggle = document.querySelector('#themeToggle');
const burgerBtn = document.querySelector('#burgerBtn');
const mainNav = document.querySelector('.main-nav');

const cartModal = document.querySelector('#cartModal');
const openCartBtn = document.querySelector('#openCartBtn');
const closeCartBtn = document.querySelector('#closeCartBtn');
const clearCartBtn = document.querySelector('#clearCartBtn');
const goToOrderBtn = document.querySelector('#goToOrderBtn');
const cartItemsContainer = document.querySelector('#cartItemsContainer');
const cartCount = document.querySelector('#cartCount');
const modalTotalPrice = document.querySelector('#modalTotalPrice');

const orderCartCount = document.querySelector('#orderCartCount');
const orderCartSummary = document.querySelector('#orderCartSummary');
const orderTotalPrice = document.querySelector('#orderTotalPrice');

const addProductForm = document.querySelector('#addProductForm');
const addProductFeedback = document.querySelector('#addProductFeedback');

const specsTableBody = document.querySelector('#specsTableBody');
const onlyInStockCheck = document.querySelector('#onlyInStockCheck');

const orderForm = document.querySelector('#orderForm');
const customerName = document.querySelector('#customerName');
const customerEmail = document.querySelector('#customerEmail');
const giftBoxes = document.querySelector('#giftBoxes');
const agreeTerms = document.querySelector('#agreeTerms');
const submitOrderBtn = document.querySelector('#submitOrderBtn');
const orderBanner = document.querySelector('#orderBanner');
const toastNotification = document.querySelector('#toastNotification');

// ===== 3. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
function formatPrice(value) {
  return `${value.toLocaleString('ru-RU')} ₽`;
}

function showToast(message) {
  toastNotification.textContent = message;
  toastNotification.classList.add('show');
  setTimeout(() => {
    toastNotification.classList.remove('show');
  }, 2400);
}

// ===== 4. СОЗДАНИЕ КАРТОЧКИ ТОВАРА ЧЕРЕЗ DOM =====
function createProductCard(product) {
  const card = document.createElement('article');
  card.classList.add('product-card');

  card.addEventListener('mouseover', () => {
    card.classList.add('is-highlighted');
  });
  card.addEventListener('mouseout', () => {
    card.classList.remove('is-highlighted');
  });

  const imgWrap = document.createElement('div');
  imgWrap.classList.add('product-img-wrap');

  const img = document.createElement('img');
  img.setAttribute('src', product.image);
  img.setAttribute('alt', product.title);
  img.setAttribute('loading', 'lazy');
  img.addEventListener('error', () => {
    img.src = `https://placehold.co{encodeURIComponent(product.title)}`;

  });

  const catBadge = document.createElement('span');
  catBadge.classList.add('product-cat-badge');
  catBadge.textContent = product.categoryLabel;

  imgWrap.append(img, catBadge);

  const title = document.createElement('h3');
  title.textContent = product.title;

  const desc = document.createElement('p');
  desc.classList.add('product-desc');
  desc.textContent = product.desc;

  const bottom = document.createElement('div');
  bottom.classList.add('product-bottom');

  const price = document.createElement('span');
  price.classList.add('product-price');
  price.textContent = formatPrice(product.price);

  const btnGroup = document.createElement('div');
  btnGroup.classList.add('card-btns');

  const addBtn = document.createElement('button');
  addBtn.setAttribute('type', 'button');
  addBtn.classList.add('btn', 'btn-primary');
  addBtn.textContent = 'В корзину';
  addBtn.addEventListener('click', () => {
    addToCart(product);
  });

  const delBtn = document.createElement('button');
  delBtn.setAttribute('type', 'button');
  delBtn.classList.add('btn', 'btn-outline');
  delBtn.setAttribute('title', 'Удалить товар из каталога');
  delBtn.setAttribute('aria-label', `Удалить ${product.title}`);
  delBtn.textContent = '✕';
  delBtn.addEventListener('click', () => {
    deleteProductById(product.id, card);
  });

  btnGroup.append(addBtn, delBtn);
  bottom.append(price, btnGroup);
  card.append(imgWrap, title, desc, bottom);

  return card;
}

function deleteProductById(productId, cardElement) {
  const idx = productsData.findIndex((p) => p.id === productId);
  if (idx === -1) return;

  const deletedTitle = productsData[idx].title;
  const deletedCategory = productsData[idx].categoryLabel;

  productsData.splice(idx, 1);
  cardElement.remove();

  const stillHasCategory = productsData.some((p) => p.categoryLabel === deletedCategory);
  renderCategoryTabs();
  renderCatalog();
  renderSpecsTable();

  if (!stillHasCategory) {
    showToast(`Удалена позиция «${deletedTitle}» и пустая категория «${deletedCategory}»`);
  } else {
    showToast(`Позиция «${deletedTitle}» удалена из каталога`);
  }
}

// ===== 5. ДИНАМИЧЕСКИЕ КАТЕГОРИИ И ОТРИСОВКА КАТАЛОГА =====
function renderCategoryTabs() {
  categoryTabsContainer.innerHTML = '';

  const availableCategories = new Map();
  productsData.forEach((item) => {
    if (!availableCategories.has(item.category)) {
      availableCategories.set(item.category, item.categoryLabel);
    }
  });

  if (activeCategory !== 'all' && !availableCategories.has(activeCategory)) {
    activeCategory = 'all';
  }

  const allBtn = document.createElement('button');
  allBtn.setAttribute('type', 'button');
  allBtn.classList.add('tab-btn');
  if (activeCategory === 'all') {
    allBtn.classList.add('active');
  }
  allBtn.textContent = `Все (${productsData.length})`;
  allBtn.addEventListener('click', () => {
    activeCategory = 'all';
    renderCategoryTabs();
    renderCatalog();
  });
  categoryTabsContainer.append(allBtn);

  availableCategories.forEach((label, catKey) => {
    const countInCat = productsData.filter((p) => p.category === catKey).length;
    const btn = document.createElement('button');
    btn.setAttribute('type', 'button');
    btn.classList.add('tab-btn');
    if (activeCategory === catKey) {
      btn.classList.add('active');
    }
    btn.textContent = `${label} (${countInCat})`;
    btn.addEventListener('click', () => {
      activeCategory = catKey;
      renderCategoryTabs();
      renderCatalog();
    });
    categoryTabsContainer.append(btn);
  });
}

function renderCatalog() {
  productsGrid.innerHTML = '';

  const query = searchInput.value.trim().toLowerCase();
  const maxPrice = Number(maxPriceInput.value) || Infinity;

  const filtered = productsData.filter((item) => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const matchesQuery = item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
    const matchesPrice = item.price <= maxPrice;
    return matchesCat && matchesQuery && matchesPrice;
  });

  visibleProductsCount.textContent = filtered.length;

  if (filtered.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.textContent = 'По заданным параметрам позиции не найдены.';
    productsGrid.append(emptyMsg);
    return;
  }

  filtered.forEach((product) => {
    const cardElement = createProductCard(product);
    productsGrid.append(cardElement);
  });
}

searchInput.addEventListener('input', renderCatalog);
maxPriceInput.addEventListener('input', renderCatalog);

// Добавление новой карточки через форму (createElement + append)
addProductForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const titleVal = document.querySelector('#newProdTitle').value.trim();
  const catLabelVal = document.querySelector('#newProdCategory').value.trim();
  const priceVal = Number(document.querySelector('#newProdPrice').value);
  const imageVal = document.querySelector('#newProdImage').value.trim();
  const descVal = document.querySelector('#newProdDesc').value.trim();
  const autonomyVal = document.querySelector('#newProdAutonomy').value.trim();
  const buildVal = document.querySelector('#newProdBuild').value.trim();
  const inStockVal = document.querySelector('#newProdStock').value === 'true';

  if (!titleVal || !catLabelVal || !descVal || priceVal < 100) {
    addProductFeedback.textContent = 'Заполните обязательные поля: название, категорию, описание и цену (от 100 ₽).';
    return;
  }

  const catKey = catLabelVal.toLowerCase();
  const existingCat = productsData.find((p) => p.category === catKey);
  const finalCategoryLabel = existingCat
    ? existingCat.categoryLabel
    : catLabelVal.charAt(0).toUpperCase() + catLabelVal.slice(1);

  const newProduct = {
    id: Date.now(),
    title: titleVal,
    category: catKey,
    categoryLabel: finalCategoryLabel,
    price: priceVal,
    desc: descVal,
    specsAutonomy: autonomyVal || 'Стандартный интерфейс',
    specsBuild: buildVal || 'Металл / Поликарбонат',
    inStock: inStockVal,
    image: imageVal || 'assets/images/prod-1.webp'
  };

  productsData.unshift(newProduct);
  addProductForm.reset();
  addProductFeedback.textContent = `Товар «${titleVal}» добавлен в категорию «${finalCategoryLabel}» и в таблицу!`;

  renderCategoryTabs();
  renderCatalog();
  renderSpecsTable();
});

// ===== 6. ГЕНЕРАЦИЯ ТАБЛИЦЫ ХАРАКТЕРИСТИК ЧЕРЕЗ DOM =====
function renderSpecsTable() {
  specsTableBody.innerHTML = '';

  productsData.forEach((product) => {
    if (onlyInStockCheck.checked && !product.inStock) {
      return;
    }

    const tr = document.createElement('tr');
    tr.addEventListener('click', (event) => {
      if (!event.target.closest('.status-btn')) {
        tr.classList.toggle('selected-row');
      }
    });

    const tdTitle = document.createElement('td');
    const strong = document.createElement('strong');
    strong.textContent = product.title;
    tdTitle.append(strong);

    const tdCat = document.createElement('td');
    tdCat.textContent = product.categoryLabel;

    const tdAutonomy = document.createElement('td');
    tdAutonomy.textContent = product.specsAutonomy;

    const tdBuild = document.createElement('td');
    tdBuild.textContent = product.specsBuild;

    const tdPrice = document.createElement('td');
    tdPrice.textContent = product.price.toLocaleString('ru-RU');

    const tdStatus = document.createElement('td');
    const statusBtn = document.createElement('button');
    statusBtn.setAttribute('type', 'button');
    statusBtn.classList.add('status-btn', product.inStock ? 'in-stock' : 'out-stock');
    statusBtn.textContent = product.inStock ? 'В наличии' : 'Под заказ';

    statusBtn.addEventListener('click', () => {
      product.inStock = !product.inStock;
      renderSpecsTable();
    });

    tdStatus.append(statusBtn);
    tr.append(tdTitle, tdCat, tdAutonomy, tdBuild, tdPrice, tdStatus);
    specsTableBody.append(tr);
  });
}

onlyInStockCheck.addEventListener('change', renderSpecsTable);

// ===== 7. КОРЗИНА (ДОБАВЛЕНИЕ / УДАЛЕНИЕ ОБЪЕКТОВ) =====
function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`В корзине: ${product.title}`);
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSum = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;
  orderCartCount.textContent = totalItems;
  modalTotalPrice.textContent = formatPrice(totalSum);
  orderTotalPrice.textContent = formatPrice(totalSum);

  cartItemsContainer.innerHTML = '';
  orderCartSummary.innerHTML = '';

  if (cart.length === 0) {
    const pModal = document.createElement('p');
    pModal.textContent = 'В корзине пока нет товаров.';
    cartItemsContainer.append(pModal);

    const pOrder = document.createElement('p');
    pOrder.textContent = 'Корзина пуста. Добавьте позиции из каталога выше.';
    orderCartSummary.append(pOrder);
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement('div');
    row.classList.add('cart-row');

    const info = document.createElement('span');
    info.textContent = `${item.title} × ${item.qty} (${formatPrice(item.price * item.qty)})`;

    const removeBtn = document.createElement('button');
    removeBtn.setAttribute('type', 'button');
    removeBtn.classList.add('btn', 'btn-danger');
    removeBtn.textContent = 'Удалить';
    removeBtn.addEventListener('click', () => {
      cart = cart.filter((c) => c.id !== item.id);
      row.remove();
      updateCartUI();
    });

    row.append(info, removeBtn);
    cartItemsContainer.append(row);

    const summaryRow = document.createElement('div');
    summaryRow.classList.add('summary-item');
    const nameSpan = document.createElement('span');
    nameSpan.textContent = `${item.title} (${item.qty} шт.)`;
    const priceSpan = document.createElement('strong');
    priceSpan.textContent = formatPrice(item.price * item.qty);
    summaryRow.append(nameSpan, priceSpan);
    orderCartSummary.append(summaryRow);
  });
}

openCartBtn.addEventListener('click', () => {
  cartModal.hidden = false;
});

closeCartBtn.addEventListener('click', () => {
  cartModal.hidden = true;
});

goToOrderBtn.addEventListener('click', () => {
  cartModal.hidden = true;
});

clearCartBtn.addEventListener('click', () => {
  cart = [];
  updateCartUI();
});

cartModal.addEventListener('click', (event) => {
  if (event.target === cartModal) {
    cartModal.hidden = true;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !cartModal.hidden) {
    cartModal.hidden = true;
  }
});

// ===== 8. ТЕМА (DARK / LIGHT) И МОБИЛЬНОЕ МЕНЮ =====
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  const isDark = document.body.classList.contains('dark-theme');
  themeToggle.textContent = isDark ? '☀' : '◑';
});

burgerBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  burgerBtn.setAttribute('aria-expanded', String(isOpen));
});
// ===== 9. ВАЛИДАЦИЯ ФОРМЫ ОФОРМЛЕНИЯ ЗАКАЗА В РЕАЛЬНОМ ВРЕМЕНИ =====
const nameError = document.querySelector('#nameError');
const emailError = document.querySelector('#emailError');
const boxesError = document.querySelector('#boxesError');
const agreeError = document.querySelector('#agreeError');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateNameField(showWarning = true) {
const val = customerName.value.trim();
if (val.length === 0) {
if (showWarning) {
nameError.textContent = 'Укажите ваше имя и фамилию.';
customerName.classList.add('invalid');
}
return false;
}
if (val.length < 3) {
if (showWarning) {
nameError.textContent = 'Имя должно содержать минимум 3 символа.';
customerName.classList.add('invalid');
}
return false;
}
nameError.textContent = '';
customerName.classList.remove('invalid');
return true;
}
function validateEmailField(showWarning = true) {
const val = customerEmail.value.trim();
if (val.length === 0) {
if (showWarning) {
emailError.textContent = 'Введите адрес электронной почты.';
customerEmail.classList.add('invalid');
}
return false;
}
if (!emailPattern.test(val)) {
if (showWarning) {
emailError.textContent = 'Неверный формат почты (пример: name@domain.ru).';
customerEmail.classList.add('invalid');
}
return false;
}
emailError.textContent = '';
customerEmail.classList.remove('invalid');
return true;
}
function validateBoxesField(showWarning = true) {
const val = Number(giftBoxes.value);
if (Number.isNaN(val) || val < 0 || val > 10) {
if (showWarning) {
boxesError.textContent = 'Укажите количество от 0 до 10.';
giftBoxes.classList.add('invalid');
}
return false;
}
boxesError.textContent = '';
giftBoxes.classList.remove('invalid');
return true;
}
function validateAgreeField(showWarning = true) {
if (!agreeTerms.checked) {
if (showWarning) {
agreeError.textContent = 'Необходимо согласие на обработку данных.';
}
return false;
}
agreeError.textContent = '';
return true;
}
function updateOrderButtonState() {
const isNameOk = validateNameField(false);
const isEmailOk = validateEmailField(false);
const isBoxesOk = validateBoxesField(false);
const isAgreeOk = validateAgreeField(false);
submitOrderBtn.disabled = !(isNameOk && isEmailOk && isBoxesOk && isAgreeOk);
}
customerName.addEventListener('input', () => {
validateNameField(true);
updateOrderButtonState();
});
customerEmail.addEventListener('input', () => {
validateEmailField(true);
updateOrderButtonState();
});
giftBoxes.addEventListener('input', () => {
validateBoxesField(true);
updateOrderButtonState();
});
agreeTerms.addEventListener('change', () => {
validateAgreeField(true);
updateOrderButtonState();
});
orderForm.addEventListener('submit', (event) => {
event.preventDefault();
const isNameOk = validateNameField(true);
const isEmailOk = validateEmailField(true);
const isBoxesOk = validateBoxesField(true);
const isAgreeOk = validateAgreeField(true);
orderBanner.hidden = false;
if (!isNameOk || !isEmailOk || !isBoxesOk || !isAgreeOk) {
orderBanner.className = 'form-banner error';
orderBanner.textContent = 'Пожалуйста, исправьте ошибки в форме перед отправкой.'; 
return;
}
orderBanner.className = 'form-banner success';
orderBanner.textContent = `Спасибо, «${customerName.value.trim()}»! Ваш заказ успешно оформлен.`;
cart = [];
updateCartUI();
orderForm.reset();
updateOrderButtonState();
});
// ===== 10. ПЕРВИЧНАЯ ИНИЦИАЛИЗАЦИЯ =====
renderCategoryTabs();
renderCatalog();
renderSpecsTable();
updateCartUI();
updateOrderButtonState();