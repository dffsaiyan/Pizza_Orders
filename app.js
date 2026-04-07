let appData = null;
let cart = [];
let currentProduct = null;
let selectedCategoryId = 'pizza';
let orderOptions = {
    size: null,
    addons: [],
    quantity: 1
};

const initialData = {
  "categories": [
    { "id": "pizza", "name": "Pizza", "icon": "🍕" },
    { "id": "pasta", "name": "Pasta", "icon": "🍝" },
    { "id": "drinks", "name": "Drinks", "icon": "🥤" },
    { "id": "burgers", "name": "Burgers", "icon": "🍔" },
    { "id": "chicken", "name": "Chicken", "icon": "🍗" }
  ],
  "restaurant": {
    "name": "Papa's Pizza",
    "rating": 4.5,
    "status": "Open",
    "delivery_time": "25 Mins",
    "logo": "Logo_Papa's_Pizza.jpg"
  },
    "products": [
    {
      "id": "p1",
      "categoryId": "pizza",
      "name": "Italian Supreme",
      "description": "Pizza Sauce, Tomato, Green Pepper, Black Olives, Beef Pepperoni, Parsley, Sun Dried Tomato, Mozzarella Cheese",
      "image": "Italian_Supreme.jpg",
      "basePrice": 19.99,
      "sizes": [
        { "id": "l", "name": "Large 13,5\"", "price": 19.99 },
        { "id": "s", "name": "Small 9,5\"", "price": 10.99 },
        { "id": "m", "name": "Medium 11,5\"", "price": 15.99 }
      ],
      "addons": [
        { "id": "a1", "name": "Extra Cheese", "price": 1.00 },
        { "id": "a2", "name": "Chicken", "price": 1.00 }
      ]
    },
    {
      "id": "p2",
      "categoryId": "pizza",
      "name": "Kimchi BBQ Chicken",
      "description": "Spicy Kimchi, BBQ Chicken breast, Onions, Green Peppers, Mozzarella.",
      "image": "Kimchi_BBQ_Chicken.jpg",
      "basePrice": 19.99,
      "sizes": [
        { "id": "l", "name": "Large 13,5\"", "price": 19.99 },
        { "id": "s", "name": "Small 9,5\"", "price": 10.99 },
        { "id": "m", "name": "Medium 11,5\"", "price": 15.99 }
      ],
      "addons": [
        { "id": "a1", "name": "Extra Cheese", "price": 1.00 }
      ]
    },
    {
      "id": "p3",
      "categoryId": "pizza",
      "name": "Peri-Peri",
      "description": "Peri-Peri chicken, spicy sauce, bell peppers, mozzarella.",
      "image": "Peri-Peri_Pizza.jpg",
      "basePrice": 19.99,
      "sizes": [
        { "id": "l", "name": "Large 13,5\"", "price": 19.99 },
        { "id": "s", "name": "Small 9,5\"", "price": 10.99 },
        { "id": "m", "name": "Medium 11,5\"", "price": 15.99 }
      ],
      "addons": [
        { "id": "a1", "name": "Extra Cheese", "price": 1.00 }
      ]
    },
    {
      "id": "p4",
      "categoryId": "pasta",
      "name": "Bolognese Pasta",
      "description": "Rich beef ragu, parmesan cheese, and fresh herbs.",
      "image": "Pasta_Bolognese.jpg",
      "basePrice": 12.99,
      "sizes": [
        { "id": "reg", "name": "Regular", "price": 12.99 },
        { "id": "large", "name": "Large", "price": 15.99 }
      ],
      "addons": []
    },
    {
      "id": "p5",
      "categoryId": "drinks",
      "name": "Coca Cola",
      "description": "Classic refreshing cola.",
      "image": "cocaCola.jpg",
      "basePrice": 2.50,
      "sizes": [
        { "id": "330ml", "name": "330ml", "price": 2.50 },
        { "id": "500ml", "name": "500ml", "price": 3.50 }
      ],
      "addons": []
    }
  ]
};

// --- Initialization ---

async function init() {
    try {
        // Try fetching external data, but fallback to local constant for file:// protocol support
        const response = await fetch('data.json');
        if (response.ok) {
            appData = await response.json();
            console.log('App initialized from data.json');
        } else {
            throw new Error('Fetch failed');
        }
    } catch (error) {
        console.warn('Failed to load data.json or CORS issue, using fallback data.', error);
        appData = initialData;
    } finally {
        if (appData) {
            renderRestaurantInfo();
            renderCategories();
            renderProducts();
            updateCartBadge();
        }
    }
}

// --- Navigation ---

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    
    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    if (screenId === 'menu-screen') {
        document.querySelector('.nav-item:nth-child(1)').classList.add('active');
    } else if (screenId === 'cart-screen') {
        document.querySelector('.nav-item:nth-child(2)').classList.add('active');
        renderCart();
    }

    // Show bottom nav by default, hide on certain screens
    const bottomNav = document.querySelector('.bottom-nav');
    if (screenId === 'order-screen') {
        bottomNav.style.display = 'none';
    } else {
        bottomNav.style.display = 'flex';
    }
}

function toggleTheme() {
    document.getElementById('app').classList.toggle('dark-mode');
}

// --- Menu Screen Logic ---

function renderRestaurantInfo() {
    const res = appData.restaurant;
    const container = document.getElementById('res-header');
    container.innerHTML = `
        <div class="res-logo">
            <img src="${res.logo}" alt="Logo" style="width:100%">
        </div>
        <div class="res-details">
            <h2>${res.name}</h2>
            <div style="font-size:0.85rem; color:var(--text-muted)">Pizza • Pasta • Drinks</div>
            <div style="margin-top:4px">⭐ ${res.rating} (358)</div>
            <div class="res-stats">
                <span class="stat-chip open">${res.status}</span>
                <span class="stat-chip time"><i data-lucide="clock" style="width:12px; height:12px; margin-right:4px;"></i> ${res.delivery_time}</span>
            </div>
        </div>
    `;
    lucide.createIcons();
}

function renderCategories() {
    const container = document.getElementById('category-tabs');
    container.innerHTML = appData.categories.map(cat => `
        <div class="cat-item ${cat.id === selectedCategoryId ? 'active' : ''}" 
             onclick="selectCategory('${cat.id}')">
            ${cat.name}
        </div>
    `).join('');
}

function selectCategory(catId) {
    selectedCategoryId = catId;
    renderCategories();
    renderProducts();
}

function renderProducts() {
    const container = document.getElementById('product-list');
    const filtered = appData.products.filter(p => p.categoryId === selectedCategoryId);
    
    container.innerHTML = filtered.map(p => `
        <div class="product-card" onclick="openOrderScreen('${p.id}')">
            <img class="product-img" src="${p.image}" alt="${p.name}">
            <div class="product-name">${p.name}</div>
            <div class="product-price">$${p.basePrice.toFixed(2)}</div>
            <button class="btn-add">Add</button>
        </div>
    `).join('');
}

// --- Order Screen Logic ---

function openOrderScreen(productId) {
    const product = appData.products.find(p => p.id === productId);
    currentProduct = product;
    
    // Reset selection state
    orderOptions = {
        size: product.sizes[0], // Default to first size
        addons: [],
        quantity: 1
    };
    
    renderOrderScreen();
    showScreen('order-screen');
    
    // Hide bottom nav when ordering
    document.querySelector('.bottom-nav').style.display = 'none';
    lucide.createIcons();
}

function renderOrderScreen() {
    const p = currentProduct;
    const container = document.getElementById('order-screen');
    const totalPrice = calculateOrderPrice();
    
    container.innerHTML = `
        <div class="scroll-area">
            <div class="order-hero">
                <img src="${p.image}" alt="${p.name}">
                <button class="btn-back-floating" onclick="showScreen('menu-screen')"><i data-lucide="chevron-left"></i></button>
            </div>
            <div class="order-content">
                <h2 class="order-title">${p.name}</h2>
                <p class="order-description">${p.description}</p>
                
                <div class="section-label">Select Size</div>
                <div class="options-list">
                    ${p.sizes.map(size => `
                        <div class="option-item ${orderOptions.size.id === size.id ? 'selected' : ''}" 
                             onclick="selectSize('${size.id}')">
                            <div class="option-left">
                                <span class="radio-circle"></span>
                                <span>${size.name}</span>
                            </div>
                            <span class="price-tag">$${size.price.toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>

                ${p.addons.length > 0 ? `
                    <div class="section-label" style="margin-top:20px">Choose Add Ons</div>
                    <div class="options-list">
                        ${p.addons.map(addon => {
                            const isSelected = orderOptions.addons.find(a => a.id === addon.id);
                            return `
                            <div class="option-item ${isSelected ? 'selected' : ''}" 
                                 onclick="toggleAddon('${addon.id}')">
                                <div class="option-left">
                                    <span class="radio-circle" style="border-radius:4px"></span>
                                    <span>${addon.name}</span>
                                </div>
                                <span class="price-tag">+$${addon.price.toFixed(2)}</span>
                            </div>
                        `}).join('')}
                    </div>
                ` : ''}
            </div>
        </div>
        
        <div class="action-bar">
            <div class="qty-control">
                <button class="btn-qty" onclick="changeQty(-1)"><i data-lucide="minus"></i></button>
                <div class="qty-val">${orderOptions.quantity}</div>
                <button class="btn-qty" onclick="changeQty(1)"><i data-lucide="plus"></i></button>
            </div>
            <button class="btn-submit" onclick="addToCart()">
                Add ($ ${totalPrice.toFixed(2)})
            </button>
        </div>
    `;
    lucide.createIcons();
}

function selectSize(sizeId) {
    orderOptions.size = currentProduct.sizes.find(s => s.id === sizeId);
    renderOrderScreen();
}

function toggleAddon(addonId) {
    const addon = currentProduct.addons.find(a => a.id === addonId);
    const index = orderOptions.addons.findIndex(a => a.id === addonId);
    
    if (index > -1) {
        orderOptions.addons.splice(index, 1);
    } else {
        orderOptions.addons.push(addon);
    }
    renderOrderScreen();
}

function changeQty(delta) {
    orderOptions.quantity = Math.max(1, orderOptions.quantity + delta);
    renderOrderScreen();
}

function calculateOrderPrice() {
    const sizePrice = orderOptions.size.price;
    const addonsPrice = orderOptions.addons.reduce((sum, a) => sum + a.price, 0);
    return (sizePrice + addonsPrice) * orderOptions.quantity;
}

// --- Cart Logic ---

function addToCart() {
    const orderItem = {
        id: Date.now(),
        productId: currentProduct.id,
        name: currentProduct.name,
        image: currentProduct.image,
        size: orderOptions.size,
        addons: [...orderOptions.addons],
        quantity: orderOptions.quantity,
        totalPrice: calculateOrderPrice()
    };
    
    cart.push(orderItem);
    updateCartBadge();
    showScreen('menu-screen');
    
    // Small toast notification
    console.log('Added to cart:', orderItem);
}

function updateCartBadge() {
    const badge = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
        badge.textContent = totalItems;
        badge.style.display = 'block';
    } else {
        badge.style.display = 'none';
    }
}

function renderCart() {
    const container = document.getElementById('cart-content');
    const footer = document.getElementById('cart-footer');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding-top:100px; color:var(--text-muted)">
                <div style="margin-bottom:20px"><i data-lucide="shopping-cart" style="width:64px; height:64px; opacity:0.3"></i></div>
                <p>Your basket is empty</p>
                <button class="btn-checkout" onclick="showScreen('menu-screen')" style="width:auto; padding:10px 40px; background:var(--primary)">Shop Now</button>
            </div>
        `;
        footer.innerHTML = '';
        lucide.createIcons();
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" class="cart-img" alt="${item.name}">
            <div class="cart-info">
                <h4>${item.name}</h4>
                <p>${item.size.name}${item.addons.length > 0 ? ', ' + item.addons.map(a => a.name).join(', ') : ''}</p>
                <div class="cart-price-qty">
                    <span class="price-tag">$${item.totalPrice.toFixed(2)}</span>
                    <div style="font-weight:600">x${item.quantity}</div>
                </div>
            </div>
            <button class="btn-icon" onclick="removeFromCart(${item.id})"><i data-lucide="x" style="width:18px; color:var(--text-muted)"></i></button>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    const delivery = 2.00;
    const total = subtotal + delivery;
    
    footer.innerHTML = `
        <div class="summary-row">
            <span>Subtotal</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Delivery Fee</span>
            <span>$${delivery.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
            <span>Total</span>
            <span>$${total.toFixed(2)}</span>
        </div>
        <button class="btn-checkout">Checkout</button>
    `;
    lucide.createIcons();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    renderCart();
    updateCartBadge();
}

// Start the app
init();
