// Nanay's Batchoy & Canton Toppings — Interactive Utility Script

document.addEventListener('DOMContentLoaded', () => {
  // 1. Live Open/Closed indicator based on local Cebu time (3:00 PM – 5:00 AM)
  const statusEl = document.getElementById('live-status-text');
  if (statusEl) {
    const hour = new Date().getHours();
    const isOpen = hour >= 15 || hour < 5;
    statusEl.textContent = isOpen
      ? 'OPEN NOW · SERVING UNTIL 5:00 AM'
      : 'OPENS AT 3:00 PM · DAILY UNTIL 5:00 AM';
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // 3. Menu Category Filtering
  const filterBtns = document.querySelectorAll('.filter-pill');
  const menuItems = document.querySelectorAll('.menu-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      menuItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.hidden = !match;
      });
    });
  });

  // 4. Lightweight Group / Pickup Order Note Builder
  const orderMap = new Map();
  const orderBar = document.getElementById('order-bar');
  const orderCount = document.getElementById('order-count');
  const orderSummaryText = document.getElementById('order-summary-text');
  const orderTotal = document.getElementById('order-total');
  const clearOrderBtn = document.getElementById('clear-order-btn');
  const copyOrderBtn = document.getElementById('copy-order-btn');

  function renderOrderBar() {
    let totalItems = 0;
    let totalPrice = 0;
    const parts = [];

    orderMap.forEach((entry) => {
      totalItems += entry.qty;
      totalPrice += entry.qty * entry.price;
      parts.push(`${entry.qty}x ${entry.code}`);
    });

    if (totalItems === 0) {
      orderBar.hidden = true;
      return;
    }

    orderBar.hidden = false;
    orderCount.textContent = String(totalItems);
    orderSummaryText.textContent = `Order Note: ${parts.join(', ')}`;
    orderTotal.textContent = `₱${totalPrice}`;
  }

  menuItems.forEach((item) => {
    const btn = item.querySelector('.add-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const code = item.dataset.code;
      const name = item.dataset.name;
      const price = Number(item.dataset.price);

      const existing = orderMap.get(code);
      if (existing) {
        existing.qty += 1;
      } else {
        orderMap.set(code, { code, name, price, qty: 1 });
      }

      const qty = orderMap.get(code).qty;
      btn.classList.add('is-added');
      btn.textContent = `Added (${qty})`;
      renderOrderBar();
    });
  });

  if (clearOrderBtn) {
    clearOrderBtn.addEventListener('click', () => {
      orderMap.clear();
      document.querySelectorAll('.add-btn').forEach((btn) => {
        btn.classList.remove('is-added');
        btn.textContent = '+ Note';
      });
      renderOrderBar();
    });
  }

  if (copyOrderBtn) {
    copyOrderBtn.addEventListener('click', async () => {
      const lines = ["Nanay's Batchoy & Canton Toppings — Order Note:"];
      let total = 0;
      orderMap.forEach((entry) => {
        const sub = entry.qty * entry.price;
        total += sub;
        lines.push(`- ${entry.qty}x [${entry.code}] ${entry.name} (₱${sub})`);
      });
      lines.push(`Estimated Total: ₱${total}`);

      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        const prev = copyOrderBtn.textContent;
        copyOrderBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyOrderBtn.textContent = prev;
        }, 1600);
      } catch {
        alert(lines.join('\n'));
      }
    });
  }
});
