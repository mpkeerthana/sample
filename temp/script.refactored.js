(() => {
  "use strict";

  const INITIAL_ITEMS = [
    ["Brass Cortado", { price: 4.5, qty: 1 }],
    ["Brown Butter Cardamom Knot", { price: 4.75, qty: 1 }]
  ];

  const formatPrice = amount => `$${amount.toFixed(2)}`;

  function init() {
    const linesEl = document.getElementById("lines");
    const totalEl = document.getElementById("tot");
    const nameInput = document.getElementById("name");
    const placeOrderBtn = document.getElementById("place-order");
    const themeToggleBtn = document.getElementById("theme-toggle");

    if (!linesEl || !totalEl || !placeOrderBtn) {
      return;
    }

    const cart = new Map(
      INITIAL_ITEMS.map(([name, item]) => [name, { ...item }])
    );

    let statusEl = document.getElementById("status");
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.id = "status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      placeOrderBtn.after(statusEl);
    }

    function createStepButton(name, step, label, symbol) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.name = name;
      btn.dataset.step = String(step);
      btn.setAttribute("aria-label", label);
      btn.textContent = symbol;
      return btn;
    }

    function renderCart() {
      let total = 0;
      const fragment = document.createDocumentFragment();

      for (const [name, { price, qty }] of cart) {
        const lineTotal = price * qty;
        total += lineTotal;

        const row = document.createElement("div");
        row.className = "row qty";

        const label = document.createElement("span");
        label.textContent = name;

        const decBtn = createStepButton(name, -1, `Remove one ${name}`, "−");

        const count = document.createElement("span");
        count.className = "count";
        count.textContent = String(qty);

        const incBtn = createStepButton(name, 1, `Add one ${name}`, "+");

        const priceEl = document.createElement("b");
        priceEl.textContent = formatPrice(lineTotal);

        row.append(label, decBtn, count, incBtn, priceEl);
        fragment.append(row);
      }

      if (cart.size === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "Your order is empty.";
        fragment.append(emptyMsg);
      }

      linesEl.replaceChildren(fragment);
      totalEl.textContent = formatPrice(total);
      placeOrderBtn.disabled = cart.size === 0;
    }

    function updateItem(name, step, price) {
      const existing = cart.get(name);
      const itemPrice = existing ? existing.price : price;

      if (!Number.isFinite(itemPrice)) {
        return;
      }

      const nextQty = (existing ? existing.qty : 0) + step;
      if (nextQty > 0) {
        cart.set(name, { price: itemPrice, qty: nextQty });
      } else {
        cart.delete(name);
      }

      statusEl.textContent = "";
      renderCart();
    }

    document.addEventListener("click", event => {
      const button = event.target.closest("button[data-name]");
      if (!button) {
        return;
      }

      const name = button.dataset.name;
      const step = Number(button.dataset.step || 1);
      const price = Number(button.dataset.price);
      updateItem(name, step, price);
    });

    placeOrderBtn.addEventListener("click", () => {
      if (cart.size === 0) {
        return;
      }

      const customer = nameInput ? nameInput.value.trim() || "friend" : "friend";
      const serviceInput = document.querySelector('input[name="service"]:checked');
      const service = serviceInput ? serviceInput.value : "pickup";

      statusEl.textContent = `Thanks, ${customer}! Your ${service} order of ${totalEl.textContent} is placed.`;
    });

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => {
        const isLight = document.documentElement.classList.toggle("light");
        themeToggleBtn.textContent = isLight ? "☾ Dark" : "☼ Light";
        themeToggleBtn.setAttribute("aria-pressed", String(isLight));
      });
    }

    renderCart();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
