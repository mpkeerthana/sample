const $ = id => document.getElementById(id);
const cart = new Map([
  ["Brass Cortado", { price: 4.5, qty: 1 }],
  ["Brown Butter Cardamom Knot", { price: 4.75, qty: 1 }]
]);

const status = document.createElement("p");
status.id = "status";
status.setAttribute("role", "status");
$("place-order").after(status);

function render() {
  let total = 0, html = "";
  for (const [name, { price, qty }] of cart) {
    total += price * qty;
    html += `<div class="row qty"><span>${name}</span>
      <button type="button" data-name="${name}" data-step="-1" aria-label="Remove one ${name}">−</button>
      <span>${qty}</span>
      <button type="button" data-name="${name}" data-step="1" aria-label="Add one ${name}">+</button>
      <b>$${(price * qty).toFixed(2)}</b></div>`;
  }
  $("lines").innerHTML = html || "<p>Your order is empty.</p>";
  $("tot").textContent = "$" + total.toFixed(2);
  $("place-order").disabled = !cart.size;
}

function change(name, step, price) {
  const item = cart.get(name) || { price, qty: 0 };
  item.qty += step;
  item.qty > 0 ? cart.set(name, item) : cart.delete(name);
  status.textContent = "";
  render();
}

document.addEventListener("click", e => {
  const b = e.target.closest("button[data-name]");
  if (b) change(b.dataset.name, Number(b.dataset.step || 1), Number(b.dataset.price));
});

$("place-order").addEventListener("click", () => {
  const who = $("name").value.trim() || "friend";
  const service = document.querySelector("[name=service]:checked").value;
  status.textContent = `Thanks, ${who}! Your ${service} order of ${$("tot").textContent} is placed.`;
});

$("theme-toggle").addEventListener("click", e => {
  const light = document.documentElement.classList.toggle("light");
  e.target.textContent = light ? "☾ Dark" : "☼ Light";
});

render();
