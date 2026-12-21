// Данные товаров (в реальности — с бэкенда)
const PRODUCTS = [
  {id:1, name:'Кофейный сервиз «Meissen», 1972', desc:'Фарфор, 6 персон. Идеальное состояние, без сколов и трещин. Ручная роспись.', price:18500, img:'☕'},
  {id:2, name:'Тарелки десертные, Gien', desc:'Набор 4 шт., Франция. Фарфор с золотой каймой. Подходит для посудомоечной машины.', price:6200, img:'🍽️'},
  {id:3, name:'Чайник чугунный, Япония', desc:'Ручная работа, 0.8 л. Традиционный японский дизайн. Сохраняет тепло до 2 часов.', price:9900, img:'🫖'},
  {id:4, name:'Бокалы для вина, Bohemia', desc:'Хрусталь, комплект 6 шт. Чешское стекло, тонкая ножка, идеальная прозрачность.', price:7400, img:'🍷'}
];

// Получить корзину из localStorage
function getCart(){
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

// Сохранить корзину
function saveCart(cart){
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

// Добавить товар
function addToCart(productId){
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if(existing){
    existing.qty++;
  } else {
    cart.push({id:productId, qty:1});
  }
  saveCart(cart);
  showNotification('Товар добавлен в корзину');
}

// Удалить товар
function removeFromCart(productId){
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  renderCart();
}

// Изменить количество
function updateQty(productId, delta){
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if(item){
    item.qty += delta;
    if(item.qty <= 0){
      removeFromCart(productId);
    } else {
      saveCart(cart);
      renderCart();
    }
  }
}

// Обновить бейдж корзины
function updateCartBadge(){
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartBadge');
  if(badge){
    badge.textContent = total;
    badge.style.display = total > 0 ? 'inline' : 'none';
  }
}

// Получить товар по ID
function getProduct(id){
  return PRODUCTS.find(p => p.id === parseInt(id));
}

// Уведомление
function showNotification(text){
  const notif = document.createElement('div');
  notif.textContent = text;
  notif.style.cssText = 'position:fixed;top:80px;right:20px;background:var(--accent);color:#fff;padding:14px 24px;border-radius:2px;z-index:1000;animation:slideIn .3s';
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 2500);
}

// Инициализация
document.addEventListener('DOMContentLoaded', updateCartBadge);