const products = [
 {
 id: 1,
 name: "Духи «Под липами в цвету» 15 мл",
 description: "Изысканный, тягучий, медовый аромат липовых цветов смешивается с звонким, сладким ароматом свежей травы и нежным звучанием цветов клевера.",
 price: 899,
 image: "media/duhi.jpg",
 imageWebp: "media/duhi.webp"
 },
 {
 id: 2,
 name: "Крем баттер «Нежность ромашки»",
 description: "Экстракт ромашки обладает успокаивающими, противовоспалительными и антиоксидантными свойствами.",
price: 370,
 image: "media/scr.jpg",
 imageWebp: "media/scr.webp"
 },
 {
 id: 3,
 name: "Скраб для тела «Апельсиновый кофе»",
 description: "Почувствуйте заряд бодрости и сияние кожи с восхитительным скрабом для тела, созданным на основе натуральных масел кокоса.",
 price: 370,
 image: "media/crem.jpg", // можно заменить на другое изображение
 imageWebp: "media/crem.webp"
 },
 {
 id: 4,
 name: "Духи «Сорбетто Россо»",
 description: "Великолепный, гурманский аромат в котором сплелась сладость арбуза, озоновая свежесть, клубника, сладкое яблоко, медовая груша.",
price: 899,
 image: "media/duhi1.jpg",
 imageWebp: "media/duhi1.webp"
 },
 {
 id: 5,
 name: "Набор мыла ручной работы",
 description: "А вы знали, что во многих культурах суккулент считается символом вечной любви и верности. А кто сказал что нельзя признаться в люблю самой себе.",
price: 659,
 image: "media/mulo.jpg",
 imageWebp: "media/mulo.webp"
 },
 {
 id: 6,
 name: "Натуральный крем для рук",
 description: "Легкий увлажняющий натуральный крем для рук ручной работы, в его составе ценное виноградное масло, обладающее антиоксидантными и смягчающими свойствами.",
price: 1199,
 image: "media/crem1.jpg",
 imageWebp: "media/crem1.webp"
 }
];
let cart = [];
const productsContainer = document.getElementById('products-container');
const cartItemsEl = document.getElementById('cartitems');
const totalPriceEl = document.getElementById('totalprice');
const cartCountEl = document.getElementById('cartcount');
const cartModal = document.getElementById('cartmodal');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('closecart');
const checkoutBtn = document.getElementById('checkout-btn');

function renderCatalog() {
 productsContainer.innerHTML = '';
 products.forEach(product => {
 const card = document.createElement('div');
 card.className = 'product-card';
 card.innerHTML = `<picture>
 <source srcset="${product.imageWebp}"
type="image/webp">
 <img src="${product.image}"
alt="${product.name}" loading="lazy">
 </picture>
 <h3>${product.name}</h3>
 <p>${product.description}</p>
 <p
class="price">${product.price.toLocaleString('ru-RU')}
₽</p>
 <button onclick="addToCart(${product.id})">В корзину</button>`;
 productsContainer.appendChild(card);
 });
}


function addToCart(productId) {
 const product = products.find(p => p.id === productId);
 if (!product) return;
 const existingItem = cart.find(item => item.product.id=== productId);
 if (existingItem) {
 existingItem.quantity += 1;
 } else {
 cart.push({ product, quantity: 1 });
 }
 updateCartUI();
}
// Обновление интерфейса корзины
function updateCartUI() {
 // Обновляем счётчик
 const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
 cartCountEl.textContent = totalCount;
 // Обновляем содержимое модального окна (если открыто)
 renderCartItems();
 updateTotalPrice();
}
function renderCartItems() {
 if (!cartModal.classList.contains('hidden')) {
 if (cart.length === 0) {
 cartItemsEl.innerHTML = '<p>Корзина пуста</p>';
 } else {
 cartItemsEl.innerHTML = cart.map(item => `<div class="cart-item">
 <span>${item.product.name} × ${item.quantity}</span>
 <span>${(item.product.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
 </div>
 `).join('');
 }
 }
}
function updateTotalPrice() {
 const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
 totalPriceEl.textContent = `${total.toLocaleString('ru-RU')} ₽`;
}
// Управление модальным окном
cartBtn.addEventListener('click', () => {
 cartModal.classList.remove('hidden');
 renderCartItems();
 updateTotalPrice();
});
closeCartBtn.addEventListener('click', () => {
 cartModal.classList.add('hidden');
});
// Закрытие по клику вне окна
window.addEventListener('click', (e) => {
 if (e.target === cartModal) {
 cartModal.classList.add('hidden');
 }
});
// Оформление заказа
checkoutBtn.addEventListener('click', () => {
 if (cart.length === 0) {
 alert('Ваша корзина пуста!');
 return;
 }
 const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
 alert(`Заказ на сумму ${total.toLocaleString('ru-RU')} ₽ успешно оформлен!`);
 cart = [];
 updateCartUI();
 cartModal.classList.add('hidden');
});
// Инициализация
document.addEventListener('DOMContentLoaded', () => {
 renderCatalog();
 updateCartUI(); // на случай, если корзина уже есть (в реальном проекте — из localStorage)
});
