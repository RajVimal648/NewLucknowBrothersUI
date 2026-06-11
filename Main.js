// ====================================
//   AirFlow Fan Store — main.js
// ====================================

document.addEventListener('DOMContentLoaded', function () {

  // ─── NAVBAR SCROLL EFFECT ─────────────────────────────────────
  const nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });
  }

  // ─── COUNTDOWN TIMER (Hero promo section) ─────────────────────
  function updateCountdown() {
    const h = document.getElementById('cd-hours');
    const m = document.getElementById('cd-mins');
    const s = document.getElementById('cd-secs');
    if (!h || !m || !s) return;

    let hours = parseInt(h.textContent);
    let mins = parseInt(m.textContent);
    let secs = parseInt(s.textContent);

    secs--;
    if (secs < 0) { secs = 59; mins--; }
    if (mins < 0) { mins = 59; hours--; }
    if (hours < 0) { hours = 23; }

    h.textContent = String(hours).padStart(2, '0');
    m.textContent = String(mins).padStart(2, '0');
    s.textContent = String(secs).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);

  // ─── PRICE RANGE FILTER ───────────────────────────────────────
  const priceRange = document.getElementById('priceRange');
  const priceVal = document.getElementById('priceVal');
  if (priceRange && priceVal) {
    priceRange.addEventListener('input', () => {
      const val = parseInt(priceRange.value).toLocaleString('en-IN');
      priceVal.textContent = '₹' + val;
    });
  }

  // ─── CART QUANTITY CONTROL ────────────────────────────────────
  window.changeQty = function (btn, delta) {
    const qtyVal = btn.parentElement.querySelector('.qty-val');
    if (!qtyVal) return;
    let qty = parseInt(qtyVal.textContent) + delta;
    if (qty < 1) qty = 1;
    qtyVal.textContent = qty;
  };

  // ─── CONTACT FORM ────────────────────────────────────────────
  const sendBtn = document.getElementById('sendBtn');
  const successMsg = document.getElementById('successMsg');
  if (sendBtn && successMsg) {
    sendBtn.addEventListener('click', () => {
      sendBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
      sendBtn.disabled = true;
      setTimeout(() => {
        sendBtn.innerHTML = 'Send Message <i class="bi bi-send ms-2"></i>';
        sendBtn.disabled = false;
        successMsg.classList.remove('d-none');
        setTimeout(() => successMsg.classList.add('d-none'), 5000);
      }, 1800);
    });
  }

  // ─── ADD TO CART FEEDBACK ────────────────────────────────────
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const icon = this.querySelector('i');
      if (icon) {
        icon.className = 'bi bi-check-lg';
        this.style.background = '#1cb464';
        setTimeout(() => {
          icon.className = 'bi bi-bag-plus';
          this.style.background = '';
        }, 1200);
      }
      // Update cart badge count
      const badge = document.querySelector('.cart-badge');
      if (badge) {
        const current = parseInt(badge.textContent) || 0;
        badge.textContent = current + 1;
        badge.style.transform = 'scale(1.4)';
        setTimeout(() => badge.style.transform = '', 300);
      }
    });
  });

  // ─── PRODUCTS VIEW TOGGLE (grid/list) ─────────────────────────
  const gridBtn = document.getElementById('gridBtn');
  const listBtn = document.getElementById('listBtn');
  const productGrid = document.getElementById('productGrid');

  if (gridBtn && listBtn && productGrid) {
    gridBtn.addEventListener('click', () => {
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
      productGrid.querySelectorAll('[class*="col-"]').forEach(col => {
        col.className = col.className.replace('col-12', 'col-sm-6');
        if (!col.className.includes('col-sm-6')) col.classList.add('col-sm-6');
      });
    });

    listBtn.addEventListener('click', () => {
      listBtn.classList.add('active');
      gridBtn.classList.remove('active');
      productGrid.querySelectorAll('[class*="col-sm-6"]').forEach(col => {
        col.classList.remove('col-sm-6', 'col-xl-4');
        col.classList.add('col-12');
      });
    });
  }

  // ─── NEWSLETTER SUBSCRIBE ────────────────────────────────────
  const newsletterBtn = document.querySelector('.newsletter-input-group .btn-primary-custom');
  const newsletterInput = document.querySelector('.newsletter-input-group input');
  if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', () => {
      const email = newsletterInput.value.trim();
      if (!email || !email.includes('@')) {
        newsletterInput.style.borderColor = '#dc3545';
        setTimeout(() => newsletterInput.style.borderColor = '', 2000);
        return;
      }
      newsletterBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>';
      setTimeout(() => {
        newsletterBtn.innerHTML = '<i class="bi bi-check-lg me-1"></i> Subscribed!';
        newsletterInput.value = '';
        newsletterBtn.style.background = '#1cb464';
        setTimeout(() => {
          newsletterBtn.innerHTML = 'Subscribe <i class="bi bi-send ms-1"></i>';
          newsletterBtn.style.background = '';
        }, 3000);
      }, 1200);
    });
  }

  // ─── SMOOTH REVEAL ON SCROLL ─────────────────────────────────
  const revealElements = document.querySelectorAll('.product-card, .feature-card, .category-card, .testimonial-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = entry.target.style.transform.replace('translateY(30px)', 'translateY(0)');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }

  // ─── CART REMOVE ITEMS ───────────────────────────────────────
  document.querySelectorAll('.cart-remove').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.cart-item');
      if (item) {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.3s ease';
        setTimeout(() => item.remove(), 300);
      }
    });
  });

  // ─── COUPON APPLY FEEDBACK ───────────────────────────────────
  const couponInput = document.querySelector('.coupon-input input');
  const couponBtn = document.querySelector('.coupon-input .btn-primary-custom');
  if (couponInput && couponBtn) {
    couponBtn.addEventListener('click', () => {
      const code = couponInput.value.trim().toUpperCase();
      if (code === 'SUMMER20' || code === 'AIRFLOW10') {
        couponBtn.innerHTML = '<i class="bi bi-check-lg"></i> Applied!';
        couponBtn.style.background = '#1cb464';
        couponInput.style.borderColor = '#1cb464';
      } else {
        couponBtn.innerHTML = 'Invalid';
        couponBtn.style.background = '#dc3545';
        setTimeout(() => {
          couponBtn.innerHTML = 'Apply';
          couponBtn.style.background = '';
        }, 2000);
      }
    });
  }

});