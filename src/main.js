const DEFAULT_PRODUCTS = [
  {
    id: "polo-pique-classic",
    title: "Polo Piqué Classic Over",
    category: "polo",
    categoryLabel: "Polo Piqué",
    price: 89.00,
    rating: 4.9,
    description: "Polo oversized confeccionado con tejido piqué pesado de 100% algodón peruano de 240 GSM. Textura clásica piqué, cuello de rib grueso de 3cm y hombros caídos para la silueta streetwear definitiva.",
    material: "100% Algodón Peruano Tejido Piqué",
    weight: "240 GSM (Heavyweight)",
    fit: "Oversize Drop-shoulder",
    images: [
      "/assets/polo_black.png",
      "/assets/polo_white.png",
      "/assets/polo_lime.png"
    ],
    colors: [
      { name: "Negro", hex: "#121212", images: ["/assets/polo_black.png"] },
      { name: "Blanco", hex: "#ffffff", images: ["/assets/polo_white.png"] },
      { name: "Verde Neón", hex: "#a3e635", images: ["/assets/polo_lime.png"] }
    ],
    sizes: {
      S: 12,
      M: 18,
      L: 15,
      XL: 8,
      XXL: 4
    }
  },
  {
    id: "polera-over-hoodie",
    title: "Polera Over-Hoodie Cyber-Black",
    category: "polera",
    categoryLabel: "Polera Premium",
    price: 189.00,
    rating: 4.8,
    description: "Polera con capucha oversize hecha de felpa pesada de 400 GSM. Capucha de doble capa sin cordones para un look limpio y bolsillo canguro reforzado. Máximo abrigo y caída estructurada.",
    material: "80% Algodón / 20% Poliéster Felpado",
    weight: "400 GSM (Heavy Fleece)",
    fit: "Boxy Oversize",
    images: [
      "/assets/polera_black.png",
      "/assets/polera_white.png",
      "/assets/polera_lime.png"
    ],
    colors: [
      { name: "Negro", hex: "#121212", images: ["/assets/polera_black.png"] },
      { name: "Blanco", hex: "#ffffff", images: ["/assets/polera_white.png"] },
      { name: "Verde Neón", hex: "#a3e635", images: ["/assets/polera_lime.png"] }
    ],
    sizes: {
      S: 8,
      M: 14,
      L: 12,
      XL: 6,
      XXL: 3
    }
  },
  {
    id: "polo-pique-heavy",
    title: "Polo Piqué Heavyweight Acid Wash",
    category: "polo",
    categoryLabel: "Polo Piqué",
    price: 99.00,
    rating: 4.7,
    description: "Polo piqué oversize con lavado ácido mineral que le da una textura vintage desgastada única a cada prenda. Confeccionado en algodón heavyweight de 220 GSM con costuras dobles reforzadas.",
    material: "100% Algodón Piqué Reactivo",
    weight: "220 GSM (Heavyweight)",
    fit: "Oversize Retro",
    images: [
      "/assets/polo_grey.png",
      "/assets/polo_black.png",
      "/assets/polo_white.png"
    ],
    colors: [
      { name: "Gris Ácido", hex: "#4b5563", images: ["/assets/polo_grey.png"] },
      { name: "Negro", hex: "#121212", images: ["/assets/polo_black.png"] },
      { name: "Blanco", hex: "#ffffff", images: ["/assets/polo_white.png"] }
    ],
    sizes: {
      S: 10,
      M: 12,
      L: 10,
      XL: 5,
      XXL: 2
    }
  },
  {
    id: "polera-cyber-hoodie",
    title: "Polera Cyber Neon-Green Hoodie",
    category: "polera",
    categoryLabel: "Edición Limitada",
    price: 199.00,
    rating: 4.9,
    description: "Edición limitada urbana de color llamativo. Estructura súper pesada de 420 GSM, bolsillo canguro y costuras flatlock en color contraste. El foco de atención de cualquier outfit.",
    material: "90% Algodón / 10% Poliéster",
    weight: "420 GSM (Super Heavy)",
    fit: "Oversize Confort",
    images: [
      "/assets/polera_lime.png",
      "/assets/polera_black.png"
    ],
    colors: [
      { name: "Verde Neón", hex: "#a3e635", images: ["/assets/polera_lime.png"] },
      { name: "Negro", hex: "#121212", images: ["/assets/polera_black.png"] }
    ],
    sizes: {
      S: 5,
      M: 7,
      L: 8,
      XL: 4,
      XXL: 0
    }
  }
];

let products = [];
let cart = [];
let orders = [];
let selectedProductId = null;
let selectedSize = null;
let selectedColor = null;

function initDatabase() {
  const savedProducts = localStorage.getItem('facrix_products');
  const savedCart = localStorage.getItem('facrix_cart');
  const savedOrders = localStorage.getItem('facrix_orders');

  if (savedProducts) {
    products = JSON.parse(savedProducts);
    if (products.length > 0 && products[0].colors && !products[0].colors[0].images[0].includes('polo_black')) {
      products = [...DEFAULT_PRODUCTS];
      localStorage.setItem('facrix_products', JSON.stringify(products));
    }
  } else {
    products = [...DEFAULT_PRODUCTS];
    localStorage.setItem('facrix_products', JSON.stringify(products));
  }

  if (savedCart) {
    cart = JSON.parse(savedCart);
  } else {
    cart = [];
  }

  if (savedOrders) {
    orders = JSON.parse(savedOrders);
  } else {
    orders = [];
  }
}

function saveState() {
  localStorage.setItem('facrix_products', JSON.stringify(products));
  localStorage.setItem('facrix_cart', JSON.stringify(cart));
  localStorage.setItem('facrix_orders', JSON.stringify(orders));
}

function renderCatalog(filter = 'all') {
  const container = document.getElementById('products-grid-container');
  if (!container) return;

  container.innerHTML = '';
  
  const filteredProducts = products.filter(p => filter === 'all' || p.category === filter);
  
  filteredProducts.forEach(product => {
    const totalStock = Object.values(product.sizes).reduce((a, b) => a + b, 0);
    const stockMsg = totalStock === 0 
      ? '<span class="card-stock stock-low">AGOTADO</span>' 
      : (totalStock < 15 ? `<span class="card-stock stock-low">¡Pocas unidades! (${totalStock})</span>` : `<span class="card-stock stock-ok">En Stock</span>`);

    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;
    card.innerHTML = `
      <div class="card-img-container">
        ${totalStock === 0 ? '<span class="card-badge">SOLD OUT</span>' : ''}
        <img class="card-img" src="${product.images[0]}" alt="${product.title}" loading="lazy">
      </div>
      <div class="card-info">
        <span class="card-category">${product.categoryLabel}</span>
        <h3 class="card-title">${product.title}</h3>
        <div class="card-footer">
          <span class="card-price">S/ ${product.price.toFixed(2)}</span>
          ${stockMsg}
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => openProductDetail(product.id));
    container.appendChild(card);
  });
}

function openProductDetail(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  selectedProductId = productId;
  selectedSize = null; 
  selectedColor = null;

  document.getElementById('modal-product-category').textContent = product.categoryLabel;
  document.getElementById('modal-product-title').textContent = product.title;
  document.getElementById('modal-product-price').textContent = `S/ ${product.price.toFixed(2)}`;
  document.getElementById('modal-product-desc').textContent = product.description;
  document.getElementById('modal-product-material').textContent = product.material;
  document.getElementById('modal-product-weight').textContent = product.weight;
  document.getElementById('modal-product-fit').textContent = product.fit;

  function updateDetailGallery(imagesArray) {
    const mainImg = document.getElementById('modal-main-img');
    mainImg.src = imagesArray[0];
    mainImg.alt = product.title;

    const thumbsContainer = document.getElementById('modal-thumbnails');
    thumbsContainer.innerHTML = '';
    imagesArray.forEach((imgUrl, index) => {
      const thumbBtn = document.createElement('button');
      thumbBtn.className = `thumbnail-btn ${index === 0 ? 'active' : ''}`;
      thumbBtn.innerHTML = `<img src="${imgUrl}" alt="Vista ${index + 1}">`;
      thumbBtn.addEventListener('click', () => {
        document.querySelectorAll('.thumbnail-btn').forEach(btn => btn.classList.remove('active'));
        thumbBtn.classList.add('active');
        mainImg.src = imgUrl;
      });
      thumbsContainer.appendChild(thumbBtn);
    });
  }

  const colorsSection = document.getElementById('modal-colors-section');
  const colorsContainer = document.getElementById('modal-colors-container');
  const colorLabel = document.getElementById('modal-selected-color-label');

  if (product.colors && product.colors.length > 0) {
    colorsSection.classList.remove('hidden');
    colorsContainer.innerHTML = '';
    
    selectedColor = product.colors[0];
    colorLabel.textContent = selectedColor.name;
    updateDetailGallery(selectedColor.images);

    product.colors.forEach((colorOpt, index) => {
      const colorBtn = document.createElement('button');
      colorBtn.className = `color-dot ${index === 0 ? 'active' : ''}`;
      colorBtn.style.backgroundColor = colorOpt.hex;
      colorBtn.title = colorOpt.name;

      colorBtn.addEventListener('click', () => {
        document.querySelectorAll('.color-dot').forEach(b => b.classList.remove('active'));
        colorBtn.classList.add('active');
        
        selectedColor = colorOpt;
        colorLabel.textContent = colorOpt.name;
        
        updateDetailGallery(colorOpt.images);
      });

      colorsContainer.appendChild(colorBtn);
    });
  } else {
    colorsSection.classList.add('hidden');
    selectedColor = null;
    updateDetailGallery(product.images);
  }

  const sizesContainer = document.getElementById('modal-sizes-container');
  sizesContainer.innerHTML = '';
  
  const sizeKeys = ['S', 'M', 'L', 'XL', 'XXL'];
  sizeKeys.forEach(size => {
    const stock = product.sizes[size] || 0;
    const btn = document.createElement('button');
    btn.className = 'size-btn';
    btn.textContent = size;
    
    if (stock === 0) {
      btn.disabled = true;
    }
    
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectSize(size, stock);
    });
    
    sizesContainer.appendChild(btn);
  });

  const addBtn = document.getElementById('add-to-cart-btn');
  addBtn.disabled = true;
  addBtn.textContent = 'Selecciona tu Talla';
  document.getElementById('modal-stock-status-msg').textContent = 'Elige una talla para consultar el stock disponible.';
  document.getElementById('modal-stock-status-msg').className = 'stock-status-msg';

  document.getElementById('product-detail-modal').classList.add('active');
}

function selectSize(size, stock) {
  selectedSize = size;
  const addBtn = document.getElementById('add-to-cart-btn');
  const stockMsg = document.getElementById('modal-stock-status-msg');
  
  addBtn.disabled = false;
  addBtn.textContent = 'Agregar al Carrito';
  
  if (stock <= 3) {
    stockMsg.textContent = `¡Solo quedan ${stock} unidades en talla ${size}!`;
    stockMsg.className = 'stock-status-msg text-neon-pink';
  } else {
    stockMsg.textContent = `Stock disponible: ${stock} unidades en talla ${size}`;
    stockMsg.className = 'stock-status-msg text-neon-green';
  }
}

function closeProductDetail() {
  document.getElementById('product-detail-modal').classList.remove('active');
  selectedProductId = null;
  selectedSize = null;
}

function addToCart(productId, size, color) {
  const product = products.find(p => p.id === productId);
  if (!product || !size) return;

  const currentAvailableStock = product.sizes[size] || 0;

  const cartItem = cart.find(item => item.productId === productId && item.size === size && item.color === color);

  if (cartItem) {
    if (cartItem.qty >= currentAvailableStock) {
      alert(`Lo sentimos. No disponemos de más stock para la talla ${size} de este modelo.`);
      return;
    }
    cartItem.qty += 1;
  } else {
    if (currentAvailableStock <= 0) {
      alert('Talla agotada.');
      return;
    }

    let itemImage = product.images[0];
    if (product.colors && color) {
      const colorOpt = product.colors.find(c => c.name === color);
      if (colorOpt && colorOpt.images.length > 0) {
        itemImage = colorOpt.images[0];
      }
    }

    cart.push({
      productId: productId,
      title: product.title,
      price: product.price,
      image: itemImage,
      size: size,
      color: color || "Único",
      qty: 1
    });
  }

  saveState();
  updateCartBadge();
  renderCartDrawer();
  
  closeProductDetail();
  openCartDrawer();
}
function openCartDrawer() {
  document.getElementById('cart-drawer-overlay').classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer-overlay').classList.remove('active');
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-list');
  const footer = document.getElementById('cart-summary-footer');
  const qtyBadge = document.getElementById('cart-drawer-qty-count');
  
  if (!container || !footer) return;

  container.innerHTML = '';

  if (cart.length === 0) {
    footer.classList.add('hidden');
    qtyBadge.textContent = '0';
    container.innerHTML = `
      <div class="empty-cart-state">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="empty-cart-icon"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        <p>Tu carrito está vacío.</p>
        <button class="btn-secondary-neon inline-btn" id="cart-continue-shopping">Ver Catálogo</button>
      </div>
    `;
    
    document.getElementById('cart-continue-shopping').addEventListener('click', closeCartDrawer);
    return;
  }

  footer.classList.remove('hidden');

  let totalQty = 0;
  let subtotal = 0;

  cart.forEach((item, index) => {
    totalQty += item.qty;
    subtotal += item.price * item.qty;
    
    const origProduct = products.find(p => p.id === item.productId);
    const availableStock = origProduct ? (origProduct.sizes[item.size] || 0) : 0;

    const cartCard = document.createElement('div');
    cartCard.className = 'cart-item';
    cartCard.innerHTML = `
      <div class="cart-item-img-wrapper">
        <img src="${item.image}" alt="${item.title}">
      </div>
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.title}</h4>
        <div class="cart-item-meta">Talla: <span class="meta-size-badge">${item.size}</span> | Color: <span class="meta-color-badge" style="font-weight:700; color:var(--color-neon-green)">${item.color}</span></div>
        <div class="cart-item-qty-row">
          <div class="qty-control">
            <button class="qty-btn dec-qty" data-index="${index}">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn inc-qty" data-index="${index}" ${item.qty >= availableStock ? 'disabled' : ''}>+</button>
          </div>
        </div>
      </div>
      <div class="cart-item-price-col">
        <button class="cart-item-remove-btn remove-item" data-index="${index}">&times;</button>
        <span class="cart-item-price">S/ ${(item.price * item.qty).toFixed(2)}</span>
      </div>
    `;

    cartCard.querySelector('.dec-qty').addEventListener('click', () => changeItemQty(index, -1));
    cartCard.querySelector('.inc-qty').addEventListener('click', () => changeItemQty(index, 1));
    cartCard.querySelector('.remove-item').addEventListener('click', () => removeCartItem(index));

    container.appendChild(cartCard);
  });

  qtyBadge.textContent = totalQty;
  document.getElementById('cart-subtotal-val').textContent = `S/ ${subtotal.toFixed(2)}`;
  document.getElementById('cart-total-val').textContent = `S/ ${subtotal.toFixed(2)}`;
}

function changeItemQty(index, delta) {
  if (cart[index]) {
    const item = cart[index];
    const origProduct = products.find(p => p.id === item.productId);
    const availableStock = origProduct ? (origProduct.sizes[item.size] || 0) : 0;
    
    const newQty = item.qty + delta;
    if (newQty <= 0) {
      removeCartItem(index);
    } else if (newQty > availableStock) {
      alert(`No es posible agregar más. Solo disponemos de ${availableStock} unidades en stock.`);
    } else {
      item.qty = newQty;
      saveState();
      updateCartBadge();
      renderCartDrawer();
    }
  }
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveState();
  updateCartBadge();
  renderCartDrawer();
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  document.getElementById('cart-badge-count').textContent = count;
  document.getElementById('cart-nav-total').textContent = `S/ ${total.toFixed(2)}`;
}

function calculateSuggestedSize(height, weight, preference) {
  const heightMeters = height / 100;
  const bmi = weight / (heightMeters * heightMeters);
  
  let suggested = 'M';

  if (height < 165) {
    if (bmi < 20) suggested = 'S';
    else if (bmi < 24) suggested = 'S';
    else if (bmi < 28) suggested = 'M';
    else suggested = 'L';
  } else if (height >= 165 && height < 175) {
    if (bmi < 19) suggested = 'S';
    else if (bmi < 23) suggested = 'M';
    else if (bmi < 27) suggested = 'L';
    else suggested = 'XL';
  } else if (height >= 175 && height < 185) {
    if (bmi < 21) suggested = 'M';
    else if (bmi < 25) suggested = 'L';
    else if (bmi < 29) suggested = 'XL';
    else suggested = 'XXL';
  } else {
    if (bmi < 22) suggested = 'L';
    else if (bmi < 26) suggested = 'XL';
    else suggested = 'XXL';
  }

  const sizesList = ['S', 'M', 'L', 'XL', 'XXL'];
  let sizeIdx = sizesList.indexOf(suggested);

  if (preference === 'ceñido') {
    sizeIdx = Math.max(0, sizeIdx - 1);
  } else if (preference === 'oversized') {
    sizeIdx = Math.min(sizesList.length - 1, sizeIdx + 1);
  }

  return sizesList[sizeIdx];
}

function openFitModal() {
  document.getElementById('fit-modal').classList.add('active');
  document.getElementById('fit-result-area').classList.add('hidden');
}

function closeFitModal() {
  document.getElementById('fit-modal').classList.remove('active');
}
function handleFitCalculation(e) {
  e.preventDefault();
  const height = parseInt(document.getElementById('fit-height').value);
  const weight = parseInt(document.getElementById('fit-weight').value);
  const preference = document.querySelector('input[name="fit-preference"]:checked').value;

  if (isNaN(height) || isNaN(weight)) return;

  const suggested = calculateSuggestedSize(height, weight, preference);

  const resultBadge = document.getElementById('fit-suggested-badge');
  resultBadge.textContent = suggested;
  
  let explanation = '';
  if (preference === 'oversized') {
    explanation = `Para un estilo urbano holgado (Oversized) y tu fisionomía de ${height}cm/${weight}kg, te sugerimos llevar una talla **${suggested}**.`;
  } else if (preference === 'ceñido') {
    explanation = `Dado que prefieres las prendas más ajustadas al cuerpo, la talla **${suggested}** se adaptará de forma ceñida a tus ${height}cm y ${weight}kg.`;
  } else {
    explanation = `La talla **${suggested}** te brindará la silueta regular moderna clásica de Facrix para tus dimensiones de ${height}cm y ${weight}kg.`;
  }

  document.getElementById('fit-result-message').innerHTML = explanation;
  
  const resultArea = document.getElementById('fit-result-area');
  resultArea.classList.remove('hidden');
  resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  
  const applyBtn = document.getElementById('fit-apply-btn');
  applyBtn.onclick = () => {
    applySuggestedSize(suggested);
  };
}

function applySuggestedSize(size) {
  const sizeBtns = document.querySelectorAll('.size-btn');
  let sizeFound = false;

  sizeBtns.forEach(btn => {
    if (btn.textContent === size) {
      if (!btn.disabled) {
        btn.click();
        sizeFound = true;
      }
    }
  });

  if (sizeFound) {
    closeFitModal();
  } else {
    alert(`Lo sentimos. La talla recomendada (${size}) se encuentra actualmente agotada para este producto.`);
  }
}

function openCheckoutModal() {
  if (cart.length === 0) return;
  
  closeCartDrawer();
  document.getElementById('checkout-modal').classList.add('active');
  
  renderCheckoutSummary();
}

function closeCheckoutModal() {
  document.getElementById('checkout-modal').classList.remove('active');
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkout-summary-items');
  if (!container) return;

  container.innerHTML = '';
  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.qty;
    const row = document.createElement('div');
    row.className = 'chk-item';
    row.innerHTML = `
      <div class="chk-item-desc">
        <span class="chk-item-title">${item.title}</span>
        <span class="chk-item-size-qty">Talla: ${item.size} | Cant: ${item.qty}</span>
      </div>
      <span class="chk-item-price">S/ ${(item.price * item.qty).toFixed(2)}</span>
    `;
    container.appendChild(row);
  });

  document.getElementById('chk-subtotal').textContent = `S/ ${subtotal.toFixed(2)}`;
  document.getElementById('chk-total').textContent = `S/ ${subtotal.toFixed(2)}`;
}

function formatCardNumber(e) {
  let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  let formatted = '';
  for (let i = 0; i < value.length; i++) {
    if (i > 0 && i % 4 === 0) {
      formatted += ' ';
    }
    formatted += value[i];
  }
  e.target.value = formatted;
}

function formatCardExpiry(e) {
  let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  if (value.length > 2) {
    e.target.value = value.slice(0, 2) + '/' + value.slice(2, 4);
  } else {
    e.target.value = value;
  }
}

function handleCheckoutPayment(e) {
  e.preventDefault();

  const email = document.getElementById('chk-email').value;
  const name = document.getElementById('chk-name').value;
  const address = document.getElementById('chk-address').value;
  const phone = document.getElementById('chk-phone').value;

  const activeTab = document.querySelector('.pay-tab-btn.active').dataset.tab;
  let paymentMethod = '';
  let paymentDetails = '';

  if (activeTab === 'card-payment') {
    const cardNum = document.getElementById('card-number').value.replace(/\s/g, '');
    const cardExp = document.getElementById('card-expiry').value;
    const cardCvv = document.getElementById('card-cvv').value;

    if (cardNum.length < 16) {
      alert('Número de tarjeta inválido. Debe tener 16 dígitos.');
      return;
    }
    if (!cardExp.includes('/')) {
      alert('Fecha de expiración inválida (MM/AA).');
      return;
    }
    if (cardCvv.length < 3) {
      alert('CVV inválido. Debe ser de 3 o 4 dígitos.');
      return;
    }

    paymentMethod = 'Tarjeta Bancaria';
    paymentDetails = `VISA **** **** **** ${cardNum.slice(-4)}`;
  } else {
    const txCode = document.getElementById('yape-tx-code').value;
    if (txCode.length < 8 || isNaN(txCode)) {
      alert('Código de transacción inválido. Debe tener exactamente 8 dígitos.');
      return;
    }

    paymentMethod = 'Yape / Plin';
    paymentDetails = `Código Operación: ${txCode}`;
  }

  const processingScreen = document.getElementById('payment-processing-screen');
  processingScreen.classList.remove('hidden');

  setTimeout(() => {
    cart.forEach(cartItem => {
      const dbProduct = products.find(p => p.id === cartItem.productId);
      if (dbProduct && dbProduct.sizes[cartItem.size]) {
        dbProduct.sizes[cartItem.size] = Math.max(0, dbProduct.sizes[cartItem.size] - cartItem.qty);
      }
    });

    const orderId = 'FX-' + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toLocaleString();
    const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const newOrder = {
      id: orderId,
      date: orderDate,
      customer: {
        name,
        email,
        address,
        phone
      },
      items: [...cart],
      total: orderTotal,
      payment: {
        method: paymentMethod,
        details: paymentDetails
      },
      status: 'Pagado'
    };

    orders.push(newOrder);
    cart = [];
    
    saveState();
    
    updateCartBadge();
    renderCatalog();
    
    processingScreen.classList.add('hidden');
    closeCheckoutModal();
    
    openConfirmationModal(newOrder);

  }, 2500);
}

function openConfirmationModal(order) {
  const container = document.getElementById('confirmation-ticket');
  
  let itemsLines = '';
  order.items.forEach(item => {
    itemsLines += `<div class="ticket-line">
      <span>${item.title.substring(0, 20)} (${item.size}) x${item.qty}</span>
      <span>S/ ${(item.price * item.qty).toFixed(2)}</span>
    </div>`;
  });

  container.innerHTML = `
    <div class="ticket-header">TICKET DE COMPRA FACRIX</div>
    <div class="ticket-line"><span>CÓDIGO:</span><strong>${order.id}</strong></div>
    <div class="ticket-line"><span>FECHA:</span><span>${order.date}</span></div>
    <div class="ticket-line"><span>CLIENTE:</span><span>${order.customer.name}</span></div>
    <div class="ticket-line"><span>DESPACHO:</span><span>${order.customer.address}</span></div>
    <div class="ticket-line"><span>PAGO:</span><span>${order.payment.method}</span></div>
    <div class="divider" style="margin: 8px 0; border-top: 1px dashed rgba(255,255,255,0.1);"></div>
    ${itemsLines}
    <div class="ticket-line ticket-total">
      <span>TOTAL PAGADO:</span>
      <span>S/ ${order.total.toFixed(2)}</span>
    </div>
  `;

  document.getElementById('confirmation-modal').classList.add('active');
}

function closeConfirmationModal() {
  document.getElementById('confirmation-modal').classList.remove('active');
}

function openAdminLogin() {
  document.getElementById('admin-login-modal').classList.add('active');
  document.getElementById('admin-login-error').classList.add('hidden');
}

function closeAdminLogin() {
  document.getElementById('admin-login-modal').classList.remove('active');
}

function handleAdminLogin(e) {
  e.preventDefault();
  const user = document.getElementById('admin-user').value;
  const pass = document.getElementById('admin-pass').value;

  if (user === 'admin' && pass === 'facrix2026') {
    closeAdminLogin();
    enterAdminDashboard();
  } else {
    document.getElementById('admin-login-error').classList.remove('hidden');
  }
}

function enterAdminDashboard() {
  document.getElementById('main-content').classList.add('hidden');
  document.querySelector('.navbar').classList.add('hidden');
  document.getElementById('admin-dashboard-container').classList.remove('hidden');
  
  renderAdminOrders();
  renderAdminInventory();
}

function exitAdminDashboard() {
  document.getElementById('admin-dashboard-container').classList.add('hidden');
  document.getElementById('main-content').classList.remove('hidden');
  document.querySelector('.navbar').classList.remove('hidden');
}

function renderAdminOrders() {
  const tbody = document.getElementById('admin-orders-tbody');
  const emptyState = document.getElementById('orders-empty-state');
  const searchVal = document.getElementById('admin-order-search').value.toLowerCase();

  tbody.innerHTML = '';
  
  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchVal) ||
    o.customer.name.toLowerCase().includes(searchVal) ||
    o.customer.email.toLowerCase().includes(searchVal) ||
    o.payment.method.toLowerCase().includes(searchVal)
  );

  if (filteredOrders.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }
  
  emptyState.classList.add('hidden');

  [...filteredOrders].reverse().forEach(order => {
    const tr = document.createElement('tr');
    
    let itemsStr = '';
    order.items.forEach(item => {
      itemsStr += `<div>${item.title} (${item.size}) x${item.qty}</div>`;
    });

    const statusClass = `status-${order.status.toLowerCase()}`;

    tr.innerHTML = `
      <td><strong>${order.id}</strong></td>
      <td style="white-space: nowrap">${order.date.split(',')[0]}</td>
      <td>
        <div style="font-weight:600">${order.customer.name}</div>
        <div style="font-size:0.75rem; color:#94a3b8">${order.customer.phone} | ${order.customer.address}</div>
      </td>
      <td>${itemsStr}</td>
      <td>
        <div>${order.payment.method}</div>
        <div style="font-size:0.75rem; color:#94a3b8">${order.payment.details}</div>
      </td>
      <td style="font-weight:700">S/ ${order.total.toFixed(2)}</td>
      <td>
        <select class="status-select-btn" data-order-id="${order.id}">
          <option value="Pagado" ${order.status === 'Pagado' ? 'selected' : ''}>Pagado</option>
          <option value="Enviado" ${order.status === 'Enviado' ? 'selected' : ''}>Enviado</option>
          <option value="Entregado" ${order.status === 'Entregado' ? 'selected' : ''}>Entregado</option>
        </select>
        <span class="status-badge ${statusClass}" style="margin-top:5px; display:inline-block">${order.status}</span>
      </td>
    `;

    tr.querySelector('.status-select-btn').addEventListener('change', (e) => {
      updateOrderStatus(order.id, e.target.value);
    });

    tbody.appendChild(tr);
  });
}

function updateOrderStatus(orderId, newStatus) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    saveState();
    renderAdminOrders();
  }
}

function renderAdminInventory() {
  const tbody = document.getElementById('admin-inventory-tbody');
  tbody.innerHTML = '';

  products.forEach(product => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight:600">${product.title}</td>
      <td><input type="number" min="0" class="admin-stock-input" data-size="S" data-id="${product.id}" value="${product.sizes.S || 0}"></td>
      <td><input type="number" min="0" class="admin-stock-input" data-size="M" data-id="${product.id}" value="${product.sizes.M || 0}"></td>
      <td><input type="number" min="0" class="admin-stock-input" data-size="L" data-id="${product.id}" value="${product.sizes.L || 0}"></td>
      <td><input type="number" min="0" class="admin-stock-input" data-size="XL" data-id="${product.id}" value="${product.sizes.XL || 0}"></td>
      <td><input type="number" min="0" class="admin-stock-input" data-size="XXL" data-id="${product.id}" value="${product.sizes.XXL || 0}"></td>
      <td><button class="btn-outline-neon-sm btn-save-inventory" data-id="${product.id}">Guardar</button></td>
    `;

    tr.querySelector('.btn-save-inventory').addEventListener('click', () => {
      saveProductInventory(product.id, tr);
    });

    tbody.appendChild(tr);
  });
}

function saveProductInventory(productId, rowElement) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const inputs = rowElement.querySelectorAll('.admin-stock-input');
  inputs.forEach(input => {
    const size = input.dataset.size;
    const value = parseInt(input.value);
    if (!isNaN(value) && value >= 0) {
      product.sizes[size] = value;
    }
  });

  saveState();
  renderCatalog();
  renderAdminInventory();
  alert(`Inventario actualizado con éxito para el modelo: ${product.title}`);
}

document.addEventListener('DOMContentLoaded', () => {
  initDatabase();
  renderCatalog();
  updateCartBadge();

  document.getElementById('logo-btn').addEventListener('click', (e) => {
    e.preventDefault();
    renderCatalog('all');
    document.getElementById('productos-section').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('admin-toggle-btn').addEventListener('click', openAdminLogin);
  document.getElementById('cart-toggle-btn').addEventListener('click', () => {
    renderCartDrawer();
    openCartDrawer();
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog(btn.dataset.filter);
    });
  });

  document.getElementById('close-detail-modal').addEventListener('click', closeProductDetail);
  document.getElementById('close-fit-modal').addEventListener('click', closeFitModal);
  document.getElementById('close-cart-drawer').addEventListener('click', closeCartDrawer);
  document.getElementById('cart-drawer-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'cart-drawer-overlay') closeCartDrawer();
  });
  document.getElementById('close-checkout-modal').addEventListener('click', closeCheckoutModal);
  document.getElementById('close-admin-login').addEventListener('click', closeAdminLogin);
  document.getElementById('confirm-finish-btn').addEventListener('click', closeConfirmationModal);

  document.getElementById('add-to-cart-btn').addEventListener('click', () => {
    if (selectedProductId && selectedSize) {
      const colorName = selectedColor ? selectedColor.name : null;
      addToCart(selectedProductId, selectedSize, colorName);
    }
  });

  document.getElementById('facrix-fit-btn').addEventListener('click', openFitModal);
  document.getElementById('fit-calculator-form').addEventListener('submit', handleFitCalculation);

  document.getElementById('cart-checkout-btn').addEventListener('click', openCheckoutModal);
  
  document.querySelectorAll('.pay-tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.pay-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.pay-tab-content').forEach(c => c.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(`${btn.dataset.tab}-content`).classList.add('active');
    });
  });

  document.getElementById('card-number').addEventListener('input', formatCardNumber);
  document.getElementById('card-expiry').addEventListener('input', formatCardExpiry);

  document.getElementById('checkout-payment-form').addEventListener('submit', handleCheckoutPayment);

  document.getElementById('admin-login-form').addEventListener('submit', handleAdminLogin);
  
  document.getElementById('admin-order-search').addEventListener('input', renderAdminOrders);
  
  document.querySelectorAll('.sidebar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.admin-view').forEach(v => v.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(btn.dataset.view).classList.add('active');
    });
  });

  document.getElementById('admin-logout-btn').addEventListener('click', exitAdminDashboard);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('Service Worker registrado con éxito:', reg.scope))
        .catch(err => console.error('Error al registrar el Service Worker:', err));
    });
  }
});
