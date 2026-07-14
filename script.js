const initialProducts = [
  {id:1,name:'Kerudung Pashmina Satin - Dusty Pink',price:89000,tag:'pashmina',img:'https://images.tokopedia.net/img/cache/700/o3syd0/1997/1/1/0542dc0e11e848d4acf4fe3e45b3db94~.jpeg.webp',stock:20},
  {id:2,name:'Segi Empat Motif Floral - Olive',price:62000,tag:'segiempat',img:'https://alifmodernwear.com/wp-content/uploads/2023/02/sg-11134201-23020-1kj9h0bphzmvc2.jpg.jpg',stock:18},
  {id:3,name:'Kerudung Instan Jersey - Navy',price:75000,tag:'instan',img:'https://down-id.img.susercontent.com/file/id-11134207-7r98t-lltne1nr9gjrc9',stock:25},
  {id:4,name:'Pashmina Polos - Mocca',price:83000,tag:'pashmina',img:'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-180947746/eclemix_eclemix_rui_hijab_pashmina_inner_oval_polos_full02_idxi55bn.jpg',stock:15},
  {id:5,name:'Segi Empat Satin - Peach',price:68000,tag:'segiempat',img:'https://down-id.img.susercontent.com/file/88cb78cb8c952292879d12b997e4a3b2',stock:22},
  {id:6,name:'Kerudung Diamond - Emerald',price:92000,tag:'pashmina',img:'https://cdn.kerbel.in/assets/product/product_A4RYJRW9ED_1625035026_1.webp',stock:12},
  {id:7,name:'Hijab Segi Empat Linen - Cream',price:71000,tag:'segiempat',img:'https://id-test-11.slatic.net/p/3a50804ca38a3d58295cbeb81080da7d.jpg',stock:19},
  {id:8,name:'Instant Bergo - Black',price:54000,tag:'instan',img:'https://demarhijab.com/cdn/shop/files/RSP_1743.jpg?v=1752138363&width=1946',stock:30},
  {id:9,name:'Pashmina Wolfis - Maroon',price:97000,tag:'pashmina',img:'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/a160677bb1ca4c91b9a63deeccea9167~tplv-aphluv4xwc-resize-jpeg:700:0.jpeg',stock:10},
  {id:10,name:'Segi Empat Viscose - Sky Blue',price:64000,tag:'segiempat',img:'https://img.lazcdn.com/g/ff/kf/S2ba2016b30de430a8ef6bf4ad7851bcf8.jpg_720x720q80.jpg',stock:17}
];

const initialCategories = [
  {id:'pashmina',name:'Pashmina'},
  {id:'segiempat',name:'Segi Empat'},
  {id:'instan',name:'Instan'}
];

const initialOrders = [
  {id:'ORD-1001',customer:'Nadia A.',status:'Menunggu',total:234000,method:'GoPay',date:'2026-07-10'},
  {id:'ORD-1002',customer:'Iqbal R.',status:'Diproses',total:198000,method:'Dana',date:'2026-07-09'},
  {id:'ORD-1003',customer:'Lina S.',status:'Dikirim',total:315000,method:'OVO',date:'2026-07-07'},
  {id:'ORD-1004',customer:'Riska M.',status:'Selesai',total:145000,method:'Bank BCA',date:'2026-07-05'}
];

const initialCustomers = [
  {id:'CUS-001',name:'Nadia A.',email:'nadia@example.com',lastOrder:'2026-07-10'},
  {id:'CUS-002',name:'Iqbal R.',email:'iqbal@example.com',lastOrder:'2026-07-09'},
  {id:'CUS-003',name:'Lina S.',email:'lina@example.com',lastOrder:'2026-07-07'},
  {id:'CUS-004',name:'Riska M.',email:'riska@example.com',lastOrder:'2026-07-05'}
];

const adminCredentials = {username:'admin', password:'admin123'};
const cart = new Set();
const grid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const cartToggle = document.getElementById('cartToggle');
const cartClose = document.getElementById('cartClose');
const cartOverlay = document.getElementById('cartOverlay');
const cartPanel = document.getElementById('cartPanel');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const paymentSelect = document.getElementById('paymentSelect');
const paymentNote = document.getElementById('paymentNote');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
const checkoutModalClose = document.getElementById('checkoutModalClose');
const checkoutModalOk = document.getElementById('checkoutModalOk');
const checkoutSummary = document.getElementById('checkoutSummary');
const checkoutProof = document.getElementById('checkoutProof');
const siteModal = document.getElementById('siteModal');
const siteModalOverlay = document.getElementById('siteModalOverlay');
const productModal = document.getElementById('productModal');
const productModalOverlay = document.getElementById('productModalOverlay');
const productModalClose = document.getElementById('productModalClose');
const productModalName = document.getElementById('productModalName');
const productModalImage = document.getElementById('productModalImage');
const productModalPrice = document.getElementById('productModalPrice');
const productModalCategory = document.getElementById('productModalCategory');
const productModalStock = document.getElementById('productModalStock');
const productModalDescription = document.getElementById('productModalDescription');
const productModalAddBtn = document.getElementById('productModalAddBtn');
const cartTabButtons = document.querySelectorAll('.cart-tab');
const cartPageItems = document.getElementById('cartPageItems');
const cartPagePayment = document.getElementById('cartPagePayment');
const adminToggle = document.getElementById('adminToggle');
const adminOverlay = document.getElementById('adminOverlay');
const adminLoginModal = document.getElementById('adminLoginModal');
const adminLoginClose = document.getElementById('adminLoginClose');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminLoginSubmit = document.getElementById('adminLoginSubmit');
const adminUsername = document.getElementById('adminUsername');
const adminPassword = document.getElementById('adminPassword');
const adminLoginHelp = document.getElementById('adminLoginHelp');
const adminPanel = document.getElementById('adminPanel');
const adminNavItems = document.querySelectorAll('.admin-nav-item');
const adminSections = document.querySelectorAll('.admin-section');
const adminLogout = document.getElementById('adminLogout');
const adminAddProductBtn = document.getElementById('adminAddProductBtn');
const adminProductFormWrapper = document.getElementById('adminProductFormWrapper');
const adminProductForm = document.getElementById('adminProductForm');
const productNameInput = document.getElementById('productName');
const productPriceInput = document.getElementById('productPrice');
const productCategorySelect = document.getElementById('productCategory');
const productImageUrlInput = document.getElementById('productImageUrl');
const productImageFileInput = document.getElementById('productImageFile');
const productStockInput = document.getElementById('productStock');
const cancelProductBtn = document.getElementById('cancelProductBtn');
const productIdInput = document.getElementById('productIdInput');
const adminProductList = document.getElementById('adminProductList');
const adminCategoryForm = document.getElementById('adminCategoryForm');
const categoryNameInput = document.getElementById('categoryName');
const adminCategoryList = document.getElementById('adminCategoryList');
const adminOrderTable = document.getElementById('adminOrderTable');
const adminCustomerTable = document.getElementById('adminCustomerTable');
const statProducts = document.getElementById('statProducts');
const statOrders = document.getElementById('statOrders');
const statCustomers = document.getElementById('statCustomers');
const statRevenue = document.getElementById('statRevenue');
const visitorCount = document.getElementById('visitorCount');
const bounceRate = document.getElementById('bounceRate');
const conversionRate = document.getElementById('conversionRate');
const customerCount = document.getElementById('customerCount');
const resetLocalDataBtn = document.getElementById('resetLocalDataBtn');
const salesChart = document.getElementById('salesChart');
let activeFilter = 'all';
let searchQuery = '';
let products = [];
let categories = [];
let orders = [];
let customers = [];

function loadFromStorage(key, fallback){
  try{
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  }catch(e){
    return fallback;
  }
}

function saveToStorage(key, value){
  localStorage.setItem(key, JSON.stringify(value));
}

function loadProducts(){
  return loadFromStorage('tokoAmelProducts', initialProducts);
}

function loadCategories(){
  return loadFromStorage('tokoAmelCategories', initialCategories);
}

function loadOrders(){
  return loadFromStorage('tokoAmelOrders', initialOrders);
}

function loadCustomers(){
  return loadFromStorage('tokoAmelCustomers', initialCustomers);
}

function saveProducts(){
  saveToStorage('tokoAmelProducts', products);
}

function saveCategories(){
  saveToStorage('tokoAmelCategories', categories);
}

function saveOrders(){
  saveToStorage('tokoAmelOrders', orders);
}

function saveCustomers(){
  saveToStorage('tokoAmelCustomers', customers);
}

function openAdminLogin(){
  adminOverlay.classList.add('show');
  adminLoginModal.classList.add('show');
  document.body.classList.add('cart-open');
  adminUsername.focus();
}

function closeAdminLogin(){
  adminOverlay.classList.remove('show');
  adminLoginModal.classList.remove('show');
  document.body.classList.remove('cart-open');
  adminLoginForm.reset();
  adminLoginHelp.textContent = '';
}

function openAdminPanel(){
  adminPanel.classList.add('active');
  adminPanel.removeAttribute('aria-hidden');
  updateDashboard();
}

function closeAdminPanel(){
  adminPanel.classList.remove('active');
  adminPanel.setAttribute('aria-hidden', 'true');
}

function loginAdmin(){
  const username = adminUsername.value.trim();
  const password = adminPassword.value.trim();
  if(username === adminCredentials.username && password === adminCredentials.password){
    closeAdminLogin();
    openAdminPanel();
    renderAdminAll();
    return;
  }

  adminLoginHelp.textContent = 'Username atau password salah.';
}

function logoutAdmin(){
  closeAdminPanel();
  closeAdminLogin();
}

function switchAdminSection(sectionId){
  adminNavItems.forEach(btn => btn.classList.toggle('active', btn.dataset.adminSection === sectionId));
  const sectionName = 'admin' + sectionId.charAt(0).toUpperCase() + sectionId.slice(1) + 'Section';
  adminSections.forEach(section => section.classList.toggle('active', section.id === sectionName));
}

function getCategoryImage(tag){
  const categoryImages = {
    pashmina: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9c8b7a6d5e4f',
    segiempat: 'https://images.unsplash.com/photo-1524503033411-c9566986fc8f?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=7b6c5d4e3f2a',
    instan: 'https://images.unsplash.com/photo-1541233349642-6e425fe6190e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c4d5e6f'
  };

  return categoryImages[tag] || 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9c8b7a6d5e4f';
}

function getProductImage(product){
  return product.img || getCategoryImage(product.tag);
}

function formatRp(n){return 'Rp '+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');}

function renderAdminCategories(){
  adminCategoryList.innerHTML = categories.map(category => `
    <li class="admin-category-item">
      <span>${category.name}</span>
      <div>
        <button class="btn ghost admin-category-edit" type="button" data-id="${category.id}">Edit</button>
        <button class="btn ghost admin-category-delete" type="button" data-id="${category.id}">Hapus</button>
      </div>
    </li>
  `).join('');

  productCategorySelect.innerHTML = categories.map(category => `
    <option value="${category.id}">${category.name}</option>
  `).join('');
}

function renderAdminProducts(){
  adminProductList.innerHTML = products.map(product => `
    <article class="admin-product-card">
      <img src="${product.img || getCategoryImage(product.tag)}" alt="${product.name}" loading="lazy">
      <div>
        <h4>${product.name}</h4>
        <p>${formatRp(product.price)} · ${product.stock} stok</p>
        <p>Kategori: ${categories.find(c=>c.id===product.tag)?.name || product.tag}</p>
      </div>
      <div class="admin-product-actions">
        <button class="btn ghost admin-product-edit" type="button" data-id="${product.id}">Edit</button>
        <button class="btn ghost admin-product-delete" type="button" data-id="${product.id}">Hapus</button>
      </div>
    </article>
  `).join('');
}

function renderAdminOrders(){
  adminOrderTable.innerHTML = orders.map(order => `
    <tr>
      <td>${order.id}</td>
      <td>${order.customer}</td>
      <td>
        <select class="order-status-select" data-id="${order.id}">
          <option ${order.status==='Menunggu'?'selected':''}>Menunggu</option>
          <option ${order.status==='Diproses'?'selected':''}>Diproses</option>
          <option ${order.status==='Dikirim'?'selected':''}>Dikirim</option>
          <option ${order.status==='Selesai'?'selected':''}>Selesai</option>
        </select>
      </td>
      <td>${formatRp(order.total)}</td>
      <td>${order.method}</td>
      <td>${order.date}</td>
    </tr>
  `).join('');
}

function renderAdminCustomers(){
  adminCustomerTable.innerHTML = customers.map(customer => `
    <tr>
      <td>${customer.name}</td>
      <td>${customer.email}</td>
      <td>${customer.lastOrder}</td>
    </tr>
  `).join('');
}

function updateDashboard(){
  statProducts.textContent = products.length;
  statOrders.textContent = orders.length;
  statCustomers.textContent = customers.length;
  statRevenue.textContent = formatRp(orders.reduce((sum, order) => sum + order.total, 0));
  visitorCount.textContent = `${1200 + Math.floor(Math.random() * 800)}`;
  bounceRate.textContent = '35%';
  conversionRate.textContent = '8%';
  customerCount.textContent = customers.length;
  drawSalesChart();
}

function drawSalesChart(){
  if(!salesChart || !salesChart.getContext) return;
  const ctx = salesChart.getContext('2d');
  const width = salesChart.width;
  const height = salesChart.height;
  const padding = 40;
  const sales = [120, 155, 188, 170, 210, 230, 255];
  const max = Math.max(...sales) + 20;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1;
  for(let i=0; i<6; i++){
    const y = padding + ((height - padding * 2) / 6) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,111,184,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  sales.forEach((value,index)=>{
    const x = padding + ((width - padding * 2) / (sales.length - 1)) * index;
    const y = height - padding - ((height - padding * 2) * value / max);
    if(index===0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,111,184,0.16)';
  ctx.beginPath();
  sales.forEach((value,index)=>{
    const x = padding + ((width - padding * 2) / (sales.length - 1)) * index;
    const y = height - padding - ((height - padding * 2) * value / max);
    if(index===0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(width - padding, height - padding);
  ctx.lineTo(padding, height - padding);
  ctx.closePath();
  ctx.fill();
}

function clearProductForm(){
  adminProductForm.reset();
  productIdInput.value = '';
}

function showProductForm(editProduct){
  adminProductFormWrapper.classList.remove('hidden');
  if(editProduct){
    productIdInput.value = editProduct.id;
    productNameInput.value = editProduct.name;
    productPriceInput.value = editProduct.price;
    productCategorySelect.value = editProduct.tag;
    productImageUrlInput.value = editProduct.img || '';
    productStockInput.value = editProduct.stock || 0;
  } else {
    clearProductForm();
  }
}

function hideProductForm(){
  adminProductFormWrapper.classList.add('hidden');
  clearProductForm();
}

function handleCategoryAction(event){
  const button = event.target.closest('[data-category-action]');
  if(!button) return;
  const id = button.dataset.id;
  const category = categories.find(item=>item.id===id);

  if(button.dataset.categoryAction === 'edit'){
    categoryNameInput.value = category.name;
    return;
  }

  if(button.dataset.categoryAction === 'delete'){
    categories = categories.filter(item=>item.id!==id);
    if(!categories.some(cat => cat.id === products.find(p=>p.tag===id)?.tag)){
      products = products.map(product => ({...product, tag: categories[0]?.id || product.tag}));
    }
    saveCategories();
    saveProducts();
    renderAdminCategories();
    render();
    updateDashboard();
  }
}

function handleOrderStatusChange(event){
  const select = event.target.closest('.order-status-select');
  if(!select) return;
  const order = orders.find(item => item.id === select.dataset.id);
  if(!order) return;
  order.status = select.value;
  saveOrders();
}

function handleFileUpload(){
  const file = productImageFileInput.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    productImageUrlInput.value = reader.result;
  };
  reader.readAsDataURL(file);
}

function submitProductForm(event){
  event.preventDefault();
  const idValue = Number(productIdInput.value);
  const newProduct = {
    id: idValue || Date.now(),
    name: productNameInput.value.trim(),
    price: Number(productPriceInput.value),
    tag: productCategorySelect.value,
    img: productImageUrlInput.value.trim() || getCategoryImage(productCategorySelect.value),
    stock: Number(productStockInput.value)
  };

  if(idValue){
    products = products.map(item => item.id === idValue ? {...item, ...newProduct} : item);
  } else {
    products.push(newProduct);
  }

  saveProducts();
  renderAdminProducts();
  render();
  updateDashboard();
  hideProductForm();
}

function submitCategoryForm(event){
  event.preventDefault();
  const categoryName = categoryNameInput.value.trim();
  if(!categoryName) return;
  const id = categoryName.toLowerCase().replace(/\s+/g,'');
  if(categories.some(cat=>cat.id===id)){
    categoryNameInput.value = '';
    return;
  }
  categories.push({id, name: categoryName});
  saveCategories();
  renderAdminCategories();
  render();
  updateDashboard();
  categoryNameInput.value = '';
}

function resetLocalData(){
  localStorage.removeItem('tokoAmelProducts');
  localStorage.removeItem('tokoAmelCategories');
  localStorage.removeItem('tokoAmelOrders');
  localStorage.removeItem('tokoAmelCustomers');
  products = loadProducts();
  categories = loadCategories();
  orders = loadOrders();
  customers = loadCustomers();
  render();
  renderAdminAll();
  updateDashboard();
}

function renderAdminAll(){
  renderAdminCategories();
  renderAdminProducts();
  renderAdminOrders();
  renderAdminCustomers();
  updateDashboard();
}

function initApp(){
  products = loadProducts();
  categories = loadCategories();
  orders = loadOrders();
  customers = loadCustomers();
  render();
  renderAdminAll();
}


function getVisibleProducts(){
  let result = products;

  if(activeFilter !== 'all'){
    result = result.filter(p=>p.tag === activeFilter);
  }

  if(searchQuery){
    result = result.filter(p=>p.name.toLowerCase().includes(searchQuery));
  }

  return result;
}

function render(){
  const list = getVisibleProducts();
  grid.innerHTML = '';

  if(!list.length){
    grid.innerHTML = '<div class="card"><div class="title">Tidak ada produk yang cocok</div></div>';
    return;
  }

  list.forEach(p=>{
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <img class="thumb" src="${getProductImage(p)}" alt="${p.name}" onerror="this.onerror=null;this.src='${getCategoryImage(p.tag)}';" />
      <div class="meta">
        <div>
          <div class="title">${p.name}</div>
          <div style="font-size:13px;color:var(--muted)">Stok: Tersedia</div>
        </div>
        <div class="price">${formatRp(p.price)}</div>
      </div>
      <div class="buy">
        <button class="btn ghost" onclick="view(${p.id})">Lihat</button>
        <button class="btn primary" onclick="addToCart(${p.id})">Tambah</button>
      </div>`;
    grid.appendChild(el);
  });
}

function updateCartUI(){
  cartCount.textContent = cart.size;
  renderCart();
}

function openModal(){
  siteModal.classList.add('show');
  siteModalOverlay.classList.add('show');
  document.body.classList.add('cart-open');
}

function closeModal(){
  siteModal.classList.remove('show');
  siteModalOverlay.classList.remove('show');
  document.body.classList.remove('cart-open');
}

function openProductModal(){
  productModal.classList.add('show');
  productModalOverlay.classList.add('show');
  document.body.classList.add('cart-open');
}

function closeProductModal(){
  productModal.classList.remove('show');
  productModalOverlay.classList.remove('show');
  document.body.classList.remove('cart-open');
}

function renderProductModal(product){
  productModalName.textContent = product.name;
  productModalImage.src = getProductImage(product);
  productModalImage.alt = product.name;
  productModalPrice.textContent = formatRp(product.price);
  productModalCategory.textContent = categories.find(c=>c.id===product.tag)?.name || product.tag;
  productModalStock.textContent = product.stock ? `${product.stock} stok tersisa` : 'Stok habis';
  productModalDescription.textContent = `Kerudung ${product.name} dengan bahan nyaman dan motif elegan, cocok untuk acara sehari-hari maupun formal.`;
}

function openCheckoutModal(){
  checkoutModal.classList.add('show');
  checkoutModalOverlay.classList.add('show');
  document.body.classList.add('cart-open');
}

function closeCheckoutModal(){
  checkoutModal.classList.remove('show');
  checkoutModalOverlay.classList.remove('show');
  document.body.classList.remove('cart-open');
}

function switchCartTab(tab){
  cartTabButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
  cartPageItems.classList.toggle('active', tab === 'items');
  cartPagePayment.classList.toggle('active', tab === 'payment');
}

function openCart(){
  cartPanel.classList.add('open');
  cartOverlay.classList.add('show');
  cartPanel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('cart-open');
  switchCartTab('items');
}

function closeCart(){
  cartPanel.classList.remove('open');
  cartOverlay.classList.remove('show');
  cartPanel.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('cart-open');
}

function renderCart(){
  if(!cart.size){
    cartItems.innerHTML = '<div class="cart-empty">Keranjang masih kosong</div>';
    cartTotal.textContent = 'Rp 0';
    return;
  }

  const selectedProducts = products.filter(p=>cart.has(p.id));
  const total = selectedProducts.reduce((sum,p)=>sum+p.price,0);
  cartTotal.textContent = formatRp(total);

  cartItems.innerHTML = selectedProducts.map(p=>`
    <div class="cart-item">
      <img src="${getProductImage(p)}" alt="${p.name}" />
      <div class="cart-item-info">
        <div class="cart-item-title">${p.name}</div>
        <div class="cart-item-price">${formatRp(p.price)}</div>
      </div>
      <button class="cart-remove" data-remove-id="${p.id}" type="button">Hapus</button>
    </div>
  `).join('');
}

function clearCart(){
  cart.clear();
  updateCartUI();
}

function handleCheckout(){
  if(!cart.size){
    alert('Keranjang kosong. Tambahkan produk terlebih dahulu.');
    return;
  }

  const selectedProducts = products.filter(p => cart.has(p.id));
  const total = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const method = paymentSelect.value;
  const account = paymentSelect.selectedOptions[0]?.dataset.account || 'N/A';

  checkoutSummary.innerHTML = `
    <li><strong>Total:</strong> ${formatRp(total)}</li>
    <li><strong>Metode:</strong> ${method}</li>
    <li><strong>Nomor Akun/Rekening:</strong> ${account}</li>
    <li><strong>Produk:</strong> ${selectedProducts.map(p => `${p.name} (${formatRp(p.price)})`).join(', ')}</li>
  `;

  checkoutProof.textContent = `Silakan transfer ke ${method} pada nomor ${account}. Simpan bukti pembayaran dan tunggu konfirmasi. Sampai jumpa lagi di Toko Amel!`;
  clearCart();
  closeCart();
  openCheckoutModal();
}

function addToCart(id){
  cart.add(id);
  updateCartUI();
  openCart();
}

let currentModalProductId = null;

function view(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  currentModalProductId = p.id;
  renderProductModal(p);
  openProductModal();
}

document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click', ()=>{
  activeFilter = b.getAttribute('data-filter');
  render();
}));

document.getElementById('search').addEventListener('input', (e)=>{
  searchQuery = e.target.value.toLowerCase();
  render();
});

cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
siteModalClose.addEventListener('click', closeModal);
siteModalOk.addEventListener('click', closeModal);
siteModalOverlay.addEventListener('click', closeModal);
productModalClose.addEventListener('click', closeProductModal);
productModalAddBtn.addEventListener('click', ()=>{
  if(currentModalProductId){
    addToCart(currentModalProductId);
    closeProductModal();
  }
});
productModalOverlay.addEventListener('click', closeProductModal);
checkoutModalClose.addEventListener('click', closeCheckoutModal);
checkoutModalOk.addEventListener('click', closeCheckoutModal);
checkoutModalOverlay.addEventListener('click', closeCheckoutModal);
cartTabButtons.forEach(btn => btn.addEventListener('click', () => switchCartTab(btn.dataset.tab)));
paymentSelect.addEventListener('change', ()=>{
  const currentAccount = paymentSelect.selectedOptions[0].dataset.account || 'N/A';
  paymentNote.textContent = `Nomor rekening/akun: ${currentAccount}`;
});

adminToggle.addEventListener('click', openAdminLogin);
adminLoginClose.addEventListener('click', closeAdminLogin);
adminOverlay.addEventListener('click', closeAdminLogin);
adminLoginSubmit.addEventListener('click', loginAdmin);
adminLoginForm.addEventListener('submit', (event)=>{
  event.preventDefault();
  loginAdmin();
});
adminLogout.addEventListener('click', logoutAdmin);
adminNavItems.forEach(btn => btn.addEventListener('click', ()=>switchAdminSection(btn.dataset.adminSection)));
adminAddProductBtn.addEventListener('click', ()=> showProductForm());
cancelProductBtn.addEventListener('click', hideProductForm);
productImageFileInput.addEventListener('change', handleFileUpload);
adminProductForm.addEventListener('submit', submitProductForm);
adminCategoryForm.addEventListener('submit', submitCategoryForm);
adminCategoryList.addEventListener('click', handleCategoryAction);
adminOrderTable.addEventListener('change', handleOrderStatusChange);
resetLocalDataBtn.addEventListener('click', resetLocalData);
cartItems.addEventListener('click', event => {
  const button = event.target.closest('[data-remove-id]');
  if(!button) return;
  cart.delete(Number(button.dataset.removeId));
  updateCartUI();
});
checkoutBtn.addEventListener('click', handleCheckout);

adminProductList.addEventListener('click', (e)=>{
  const deleteButton = e.target.closest('.admin-product-delete');
  const editButton = e.target.closest('.admin-product-edit');
  if(deleteButton){
    const id = Number(deleteButton.dataset.id);
    products = products.filter(item => item.id !== id);
    saveProducts();
    renderAdminProducts();
    render();
    updateDashboard();
  }
  if(editButton){
    const id = Number(editButton.dataset.id);
    const product = products.find(item => item.id === id);
    showProductForm(product);
  }
});

paymentSelect.dispatchEvent(new Event('change'));
initApp();
openModal();
