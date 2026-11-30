// Nanay's Batchoy & Canton Toppings — Utility + Motion (Framer Motion Engine)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let motionApi = null;

async function initMotion() {
  if (prefersReducedMotion) return;

  try {
    motionApi = await import('https://cdn.jsdelivr.net/npm/motion@12/+esm');
  } catch {
    // Graceful degradation if offline: everything remains cleanly visible
    return;
  }

  const { animate, inView, scroll, stagger } = motionApi;
  const springSnappy = { type: 'spring', stiffness: 320, damping: 24 };
  const springBouncy = { type: 'spring', stiffness: 420, damping: 18 };

  // 1. Scroll Progress Bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    scroll(animate(progressBar, { scaleX: [0, 1] }, { ease: 'linear' }));
  }

  // 2. Orchestrated Hero Entrance
  animate(
    '.hero__col-left .taped-photo',
    { opacity: [0, 1], y: [28, 0], rotate: [-5, -1.5] },
    { ...springSnappy, delay: 0.05 }
  );

  animate(
    '.hero__kicker, .hero__title, .hero__buttons',
    { opacity: [0, 1], y: [20, 0] },
    { ...springSnappy, delay: stagger(0.08, { startDelay: 0.08 }) }
  );

  animate(
    '.hero__col-center .taped-photo',
    { opacity: [0, 1], y: [24, 0], rotate: [5, 1.5] },
    { ...springSnappy, delay: 0.25 }
  );

  animate(
    '.diner-tray',
    { opacity: [0, 1], x: [36, 0], scale: [0.97, 1] },
    { ...springSnappy, delay: 0.14 }
  );

  animate(
    '.tray-card',
    { opacity: [0, 1], y: [18, 0], scale: [0.95, 1] },
    { ...springBouncy, delay: stagger(0.07, { startDelay: 0.28 }) }
  );

  // 3. Scroll-Triggered Section Reveals
  inView(
    '.press-grid',
    () => {
      animate(
        '.press-col',
        { opacity: [0, 1], y: [24, 0] },
        { ...springSnappy, delay: stagger(0.08) }
      );
    },
    { amount: 0.2 }
  );

  inView(
    '.quote-hero',
    () => {
      animate(
        '.quote-hero__text, .quote-hero__author',
        { opacity: [0, 1], y: [26, 0] },
        { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: stagger(0.1) }
      );
      animate(
        '.quote-mark',
        { opacity: [0, 1], scale: [0.6, 1] },
        { ...springBouncy, delay: 0.12 }
      );
    },
    { amount: 0.35 }
  );

  inView(
    '.story__grid',
    () => {
      animate(
        '.story__content > *',
        { opacity: [0, 1], x: [-24, 0] },
        { ...springSnappy, delay: stagger(0.06) }
      );
      animate(
        '.taped-photo--story',
        { opacity: [0, 1], x: [30, 0], rotate: [6, 2] },
        { ...springSnappy, delay: 0.15 }
      );
    },
    { amount: 0.25 }
  );

  inView(
    '.dish-grid',
    () => {
      animate(
        '.dish-card:not([hidden])',
        { opacity: [0, 1], y: [22, 0] },
        { ...springSnappy, delay: stagger(0.05) }
      );
    },
    { amount: 0.1 }
  );

  inView(
    '.pairings-grid',
    () => {
      animate(
        '.pairing-col',
        { opacity: [0, 1], y: [28, 0] },
        { ...springSnappy, delay: stagger(0.1) }
      );
    },
    { amount: 0.2 }
  );

  inView(
    '.visit__grid',
    () => {
      animate(
        '.visit__info > *, .info-row',
        { opacity: [0, 1], y: [18, 0] },
        { ...springSnappy, delay: stagger(0.05) }
      );
      animate(
        '.visit__map',
        { opacity: [0, 1], scale: [0.96, 1] },
        { ...springSnappy, delay: 0.15 }
      );
    },
    { amount: 0.2 }
  );
}

document.addEventListener('DOMContentLoaded', () => {
  initMotion();

  // 1. Live Open/Closed indicator based on local Cebu time (3:00 PM – 5:00 AM)
  const hour = new Date().getHours();
  const isOpen = hour >= 15 || hour < 5;
  const statusCopy = isOpen
    ? 'OPEN NOW · SERVING UNTIL 5:00 AM'
    : 'OPENS AT 3:00 PM · DAILY UNTIL 5:00 AM';

  const statusEl = document.getElementById('live-status-text');
  if (statusEl) statusEl.textContent = statusCopy;
  document.querySelectorAll('.live-status-clone').forEach((el) => {
    el.textContent = statusCopy;
  });

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
      if (!expanded && motionApi && !prefersReducedMotion) {
        motionApi.animate(
          mobileNav,
          { opacity: [0, 1], y: [-10, 0] },
          { duration: 0.22, ease: 'easeOut' }
        );
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // 3. Menu Category Filtering (with smooth Motion stagger re-entry)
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

      const visible = [];
      menuItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.hidden = !match;
        if (match) visible.push(item);
      });

      if (motionApi && !prefersReducedMotion && visible.length) {
        motionApi.animate(
          visible,
          { opacity: [0, 1], y: [14, 0], scale: [0.97, 1] },
          { type: 'spring', stiffness: 360, damping: 26, delay: motionApi.stagger(0.04) }
        );
      }
    });
  });

  // 4. Lightweight Group / Pickup Order Note Builder (with spring micro-interactions)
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
      if (!orderBar.hidden && motionApi && !prefersReducedMotion) {
        motionApi
          .animate(orderBar, { opacity: [1, 0], y: [0, 60] }, { duration: 0.2 })
          .finished.then(() => {
            orderBar.hidden = true;
          });
      } else {
        orderBar.hidden = true;
      }
      return;
    }

    const wasHidden = orderBar.hidden;
    orderBar.hidden = false;
    orderCount.textContent = String(totalItems);
    orderSummaryText.textContent = `Order Note: ${parts.join(', ')}`;
    orderTotal.textContent = `₱${totalPrice}`;

    if (motionApi && !prefersReducedMotion) {
      if (wasHidden) {
        motionApi.animate(
          orderBar,
          { opacity: [0, 1], y: [70, 0] },
          { type: 'spring', stiffness: 380, damping: 26 }
        );
      } else {
        motionApi.animate(
          orderCount,
          { scale: [1.35, 1] },
          { type: 'spring', stiffness: 500, damping: 18 }
        );
      }
    }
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

      if (motionApi && !prefersReducedMotion) {
        motionApi.animate(
          btn,
          { scale: [0.9, 1.08, 1] },
          { type: 'spring', stiffness: 520, damping: 16 }
        );
      }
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
        if (motionApi && !prefersReducedMotion) {
          motionApi.animate(
            copyOrderBtn,
            { scale: [0.92, 1.06, 1] },
            { type: 'spring', stiffness: 450, damping: 18 }
          );
        }
        setTimeout(() => {
          copyOrderBtn.textContent = prev;
        }, 1600);
      } catch {
        alert(lines.join('\n'));
      }
    });
  }
});
