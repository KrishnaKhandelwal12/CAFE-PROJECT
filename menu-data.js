// ==========================================================================
// CLOUDS & CINNAMON — SHARED MENU DATA & CART SYSTEM
// Simple, sober, realistic Indian café menu in Dehradun (Student Friendly)
// ==========================================================================

const MENU_CATEGORIES = [
  { id: 'all', name: 'All Items', icon: '🍴' },
  { id: 'chai', name: 'Chai & Hot Drinks', icon: '☕' },
  { id: 'cold', name: 'Cold Drinks', icon: '🥤' },
  { id: 'quick', name: 'Quick Bites', icon: '🍟' },
  { id: 'sandwiches', name: 'Sandwiches & Burgers', icon: '🥪' },
  { id: 'mains', name: 'Main Snacks', icon: '🍝' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' }
];

const MENU_ITEMS = [
  // ☕ Chai & Hot Drinks
  {
    id: 'regular-chai',
    name: 'Regular Chai',
    category: 'chai',
    price: 30,
    description: 'Classic everyday milk chai brewed with ginger and cardamom.',
    isVeg: true
  },
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    category: 'chai',
    price: 40,
    description: 'Classic masala chai with milk and Indian spices.',
    isVeg: true
  },
  {
    id: 'ginger-chai',
    name: 'Ginger Chai',
    category: 'chai',
    price: 40,
    description: 'Strong hot tea brewed with fresh crushed ginger.',
    isVeg: true
  },
  {
    id: 'lemon-tea',
    name: 'Lemon Tea',
    category: 'chai',
    price: 40,
    description: 'Light black tea infused with fresh lemon juice and honey.',
    isVeg: true
  },
  {
    id: 'green-tea',
    name: 'Green Tea',
    category: 'chai',
    price: 50,
    description: 'Healthy hot green tea infused with light lemon flavor.',
    isVeg: true
  },
  {
    id: 'hot-coffee',
    name: 'Hot Coffee',
    category: 'chai',
    price: 60,
    description: 'Simple comforting hot milk coffee.',
    isVeg: true
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'chai',
    price: 90,
    description: 'Creamy frothy coffee brewed with rich espresso.',
    isVeg: true
  },

  // 🥤 Cold Drinks
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'cold',
    price: 100,
    description: 'Chilled milk coffee blended with ice.',
    isVeg: true
  },
  {
    id: 'cold-coffee-icecream',
    name: 'Cold Coffee with Ice Cream',
    category: 'cold',
    price: 130,
    description: 'Thick cold coffee topped with a scoop of vanilla ice cream.',
    isVeg: true
  },
  {
    id: 'lemon-soda',
    name: 'Lemon Soda',
    category: 'cold',
    price: 60,
    description: 'Refreshing soda with fresh lemon and mint.',
    isVeg: true
  },
  {
    id: 'fresh-lime',
    name: 'Fresh Lime',
    category: 'cold',
    price: 60,
    description: 'Freshly squeezed sweet and salted lime water.',
    isVeg: true
  },
  {
    id: 'iced-tea',
    name: 'Iced Tea',
    category: 'cold',
    price: 80,
    description: 'Chilled brewed tea with lemon and ice.',
    isVeg: true
  },
  {
    id: 'oreo-shake',
    name: 'Oreo Shake',
    category: 'cold',
    price: 120,
    description: 'Thick milkshake blended with crushed Oreo cookies.',
    isVeg: true
  },
  {
    id: 'chocolate-shake',
    name: 'Chocolate Shake',
    category: 'cold',
    price: 120,
    description: 'Creamy chocolate milkshake topped with chocolate syrup.',
    isVeg: true
  },

  // 🍟 Quick Bites
  {
    id: 'veg-maggi',
    name: 'Veg Maggi',
    category: 'quick',
    price: 60,
    description: 'Vegetable Maggi cooked with onion, tomato and capsicum.',
    isVeg: true
  },
  {
    id: 'cheese-maggi',
    name: 'Cheese Maggi',
    category: 'quick',
    price: 80,
    description: 'Classic Maggi loaded with melted cheese.',
    isVeg: true
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    category: 'quick',
    price: 90,
    description: 'Crispy salted golden potato fries served with dip.',
    isVeg: true
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    category: 'quick',
    price: 110,
    description: 'Crispy fries tossed with spicy peri peri seasoning.',
    isVeg: true
  },
  {
    id: 'veg-momos',
    name: 'Veg Momos',
    category: 'quick',
    price: 90,
    description: 'Steamed dumplings stuffed with seasoned minced vegetables.',
    isVeg: true
  },
  {
    id: 'paneer-momos',
    name: 'Paneer Momos',
    category: 'quick',
    price: 110,
    description: 'Steamed dumplings filled with spiced fresh paneer.',
    isVeg: true
  },
  {
    id: 'garlic-bread',
    name: 'Garlic Bread',
    category: 'quick',
    price: 90,
    description: 'Crispy toasted bread topped with garlic butter and herbs.',
    isVeg: true
  },

  // 🥪 Sandwiches & Burgers
  {
    id: 'veg-grilled-sandwich',
    name: 'Veg Grilled Sandwich',
    category: 'sandwiches',
    price: 90,
    description: 'Crispy grilled sandwich stuffed with spiced potatoes and veggies.',
    isVeg: true
  },
  {
    id: 'cheese-sandwich',
    name: 'Cheese Sandwich',
    category: 'sandwiches',
    price: 110,
    description: 'Toasted sandwich with melted cheese and fresh herbs.',
    isVeg: true
  },
  {
    id: 'paneer-sandwich',
    name: 'Paneer Sandwich',
    category: 'sandwiches',
    price: 130,
    description: 'Grilled bread stuffed with marinated paneer and chutney.',
    isVeg: true
  },
  {
    id: 'veg-burger',
    name: 'Veg Burger',
    category: 'sandwiches',
    price: 100,
    description: 'Crispy veg patty in a soft bun with lettuce and mayo.',
    isVeg: true
  },
  {
    id: 'paneer-burger',
    name: 'Paneer Burger',
    category: 'sandwiches',
    price: 130,
    description: 'Spiced paneer patty burger loaded with crunchy veggies.',
    isVeg: true
  },

  // 🍝 Main Snacks
  {
    id: 'white-sauce-pasta',
    name: 'White Sauce Pasta',
    category: 'mains',
    price: 150,
    description: 'Creamy penne pasta cooked in rich cheesy white sauce.',
    isVeg: true
  },
  {
    id: 'red-sauce-pasta',
    name: 'Red Sauce Pasta',
    category: 'mains',
    price: 150,
    description: 'Tangy penne pasta tossed in spiced tomato and herb sauce.',
    isVeg: true
  },
  {
    id: 'mix-sauce-pasta',
    name: 'Mix Sauce Pasta',
    category: 'mains',
    price: 170,
    description: 'Penne pasta in a blend of rich cream and tangy tomato sauce.',
    isVeg: true
  },
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    category: 'mains',
    price: 160,
    description: 'Freshly baked crust with tomato sauce, mozzarella and basil.',
    isVeg: true
  },
  {
    id: 'paneer-pizza',
    name: 'Paneer Pizza',
    category: 'mains',
    price: 200,
    description: 'Topped with spiced paneer cubes, capsicum and cheese.',
    isVeg: true
  },

  // 🍰 Desserts
  {
    id: 'brownie',
    name: 'Brownie',
    category: 'desserts',
    price: 90,
    description: 'Warm, fudgy chocolate brownie slice.',
    isVeg: true
  },
  {
    id: 'brownie-icecream',
    name: 'Brownie with Ice Cream',
    category: 'desserts',
    price: 120,
    description: 'Warm chocolate brownie served with vanilla ice cream.',
    isVeg: true
  },
  {
    id: 'chocolate-waffle',
    name: 'Chocolate Waffle',
    category: 'desserts',
    price: 130,
    description: 'Crispy golden waffle topped with melted chocolate syrup.',
    isVeg: true
  },
  {
    id: 'pancakes',
    name: 'Pancakes',
    category: 'desserts',
    price: 120,
    description: 'Fluffy soft pancakes served with maple syrup and butter.',
    isVeg: true
  }
];

// ==========================================================================
// CART MANAGEMENT SYSTEM (Shared across Home, Menu, and Order pages)
// Uses localStorage key: 'cc_cart'
// ==========================================================================

function getCart() {
  try {
    const raw = localStorage.getItem('cc_cart');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading cart from localStorage', e);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem('cc_cart', JSON.stringify(cart));
    updateCartUI();
  } catch (e) {
    console.error('Error saving cart to localStorage', e);
  }
}

function findMenuItem(idOrName) {
  if (!idOrName) return null;
  // Try exact id match
  let item = MENU_ITEMS.find(m => m.id === idOrName);
  if (item) return item;
  // Try case-insensitive name match
  const lower = String(idOrName).trim().toLowerCase();
  item = MENU_ITEMS.find(m => m.name.toLowerCase() === lower);
  return item || null;
}

function addToCart(idOrName, customPrice) {
  const item = findMenuItem(idOrName);
  const cart = getCart();

  let itemId, itemName, itemPrice;
  if (item) {
    itemId = item.id;
    itemName = item.name;
    itemPrice = item.price;
  } else {
    // Fallback for custom or manual name/price
    itemName = String(idOrName);
    itemId = itemName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    itemPrice = Number(customPrice) || 0;
  }

  const existingIndex = cart.findIndex(c => c.id === itemId || c.name.toLowerCase() === itemName.toLowerCase());
  if (existingIndex > -1) {
    cart[existingIndex].qty += 1;
  } else {
    cart.push({
      id: itemId,
      name: itemName,
      price: itemPrice,
      qty: 1
    });
  }

  saveCart(cart);
  showToast(`"${itemName}" added to cart!`);
  return cart;
}

function changeCartQty(index, delta) {
  const cart = getCart();
  if (cart[index]) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }
  return cart;
}

function removeCartItem(index) {
  const cart = getCart();
  if (cart[index]) {
    const removedName = cart[index].name;
    cart.splice(index, 1);
    saveCart(cart);
    showToast(`"${removedName}" removed from cart`);
  }
  return cart;
}

function clearCart() {
  localStorage.removeItem('cc_cart');
  updateCartUI();
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.qty || 0), 0);
}

function getCartSubtotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + ((item.price || 0) * (item.qty || 0)), 0);
}

function updateCartUI() {
  const count = getCartCount();
  const subtotal = getCartSubtotal();

  // Update navbar badge if present
  document.querySelectorAll('.nav-cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'inline-flex' : 'none';
  });

  // Update floating cart bar if on menu page
  const floatBar = document.getElementById('cartFloat');
  if (floatBar) {
    if (count > 0) {
      floatBar.classList.add('visible');
      const countEl = floatBar.querySelector('.cart-count');
      const totalEl = floatBar.querySelector('.cart-total');
      if (countEl) countEl.textContent = count;
      if (totalEl) totalEl.textContent = `₹${subtotal}`;
    } else {
      floatBar.classList.remove('visible');
    }
  }
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.innerHTML = '<span>🛒</span><span id="toastMsg"></span>';
    document.body.appendChild(toast);
  }
  const msgEl = document.getElementById('toastMsg') || toast;
  msgEl.textContent = message;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

// Auto update badges on DOM load
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
});
