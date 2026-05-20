// app.js - Lógica del carrito
const products = [
  { id: 1, name: 'Pizza Margarita', price: 8.99 },
  { id: 2, name: 'Hamburguesa Clásica', price: 6.5 },
  { id: 3, name: 'Ensalada César', price: 5.25 },
];

const cart = [];

function formatPrice(p) {
  return '$' + p.toFixed(2);
}

function addToCart(id) {
  const prod = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += 1;
  } else {
    cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
  }
  renderCart();
}

function removeFromCart(id) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx > -1) {
    cart.splice(idx, 1);
  }
  renderCart();
}

function renderCart() {
  const cartList = document.getElementById('cart-items');
  cartList.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.qty} - ${formatPrice(item.price * item.qty)}`;
    const btn = document.createElement('button');
    btn.textContent = 'Eliminar';
    btn.onclick = () => removeFromCart(item.id);
    li.appendChild(btn);
    cartList.appendChild(li);
  });
  document.getElementById('total').textContent = formatPrice(cart.reduce((s,i)=>s+i.price*i.qty,0));
}

function initMenu() {
  const menu = document.getElementById('menu');
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `<div><h3>${p.name}</h3><p>${formatPrice(p.price)}</p></div>`;
    const btn = document.createElement('button');
    btn.textContent = 'Añadir';
    btn.onclick = () => addToCart(p.id);
    div.appendChild(btn);
    menu.appendChild(div);
  });
}

function pay() {
  if (cart.length === 0) {
    alert('El carrito está vacío.');
    return;
  }
  // BUG intencional: línea 68
  throw new Error('Simulated critical payment error'); // <- Línea exacta del error (línea 68)

  // Código que normalmente procesaría el pago (no alcanzado)
  // ...
}

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  document.getElementById('payBtn').addEventListener('click', pay);
});
