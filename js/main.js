  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
      cursorRing.style.left = e.clientX + 'px';
      cursorRing.style.top = e.clientY + 'px';
    }, 80);
  });

  let cart = {};

  function addItem(name, price) {
    if (!cart[name]) cart[name] = { price, qty: 0 };
    cart[name].qty++;
    updateCart();
    event.target.style.transform = 'scale(1.4)';
    setTimeout(() => { event.target.style.transform = ''; }, 200);
  }

  function removeItem(name) {
    delete cart[name];
    updateCart();
  }

  function updateCart() {
    const items = Object.entries(cart);
    const cartBar = document.getElementById('cartBar');
    const summary = document.getElementById('cartSummary');
    const totalEl = document.getElementById('cartTotal');

    if (items.length === 0) {
      cartBar.classList.remove('visible');
      return;
    }
    cartBar.classList.add('visible');

    let total = 0;
    summary.innerHTML = items.map(([name, {price, qty}]) => {
      total += price * qty;
      return `<div class="cart-tag"><span class="qty">${qty}</span>${name}<button class="cart-remove" onclick="removeItem('${name}')">✕</button></div>`;
    }).join('');
    totalEl.textContent = total.toLocaleString('uz-UZ') + ' so\'m';
  }

  function showMenu(type) {
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('menu-' + type).classList.add('active');
    event.target.classList.add('active');
  }

  function openModal() {
    document.getElementById('modalOverlay').classList.add('open');
    document.getElementById('orderForm').style.display = 'block';
    document.getElementById('successScreen').style.display = 'none';
    updateModalCart();
    const now = new Date();
    now.setDate(now.getDate() + 1);
    document.getElementById('orderDate').value = now.toISOString().split('T')[0];
    document.getElementById('orderTime').value = '13:00';
  }

  function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
  }

  function handleOverlayClick(e) {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  }

  function updateModalCart() {
    const items = Object.entries(cart);
    const container = document.getElementById('modalCartItems');
    const totalEl = document.getElementById('modalTotal');
    if (items.length === 0) {
      container.innerHTML = '<p style="font-size:0.75rem; color: rgba(212,201,154,0.5); letter-spacing:0.05em;">Hali taom tanlanmagan. Menyudan tanlang.</p>';
      totalEl.textContent = '0 so\'m';
      return;
    }
    let total = 0;
    container.innerHTML = items.map(([name, {price, qty}]) => {
      total += price * qty;
      return `<div class="order-line"><span>${name} × ${qty}</span><span>${(price * qty).toLocaleString('uz-UZ')} so'm</span></div>`;
    }).join('');
    totalEl.textContent = total.toLocaleString('uz-UZ') + ' so\'m';
  }

  function submitOrder() {
    const name = document.getElementById('userName').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const date = document.getElementById('orderDate').value;
    const time = document.getElementById('orderTime').value;

    if (!name || !phone || !date || !time) {
      alert('Iltimos, barcha maydonlarni to\'ldiring.');
      return;
    }

    const code = 'N' + Math.floor(Math.random() * 9000 + 1000);
    document.getElementById('orderCode').textContent = code;
    document.getElementById('orderForm').style.display = 'none';
    document.getElementById('successScreen').style.display = 'block';

    cart = {};
    updateCart();
  }

  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));