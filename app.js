const products = {
  starter: { title: "Security Assessment Starter Kit", description: "A structured workflow for authorized web and API assessments. The planned kit includes a written authorization and scope checklist, rules of engagement, a practical assessment checklist, a finding report outline and a remediation tracker.", price: 19 },
  report: { title: "Professional Pentest Report Template", description: "A consistent client-ready reporting structure with an executive summary, scope and methodology, severity guidance, finding details, evidence fields and remediation recommendations.", price: 12 },
  commerce: { title: "E-commerce Security Checklist", description: "A practical review guide covering account security, access control, checkout flows, API permissions, data protection and common storefront security controls.", price: 9 }
};
const SUPPORT_EMAIL = "morteza.karani66@gmail.com";
const dialog = document.getElementById("product-dialog");
const title = document.getElementById("dialog-title");
const description = document.getElementById("dialog-description");
const cart = new Map();
const countNode = document.getElementById("cart-count");
const itemsNode = document.getElementById("cart-items");
const totalNode = document.getElementById("cart-total");
const orderLink = document.getElementById("email-order");
const checkoutDialog = document.getElementById("checkout-dialog");
const checkoutSummary = document.getElementById("checkout-summary");
const checkoutButton = document.getElementById("preview-checkout");
function renderCart() {
  const entries = [...cart.entries()];
  const count = entries.reduce((sum, [, qty]) => sum + qty, 0);
  const total = entries.reduce((sum, [key, qty]) => sum + products[key].price * qty, 0);
  countNode.textContent = String(count);
  totalNode.textContent = `Proposed total: $${total.toFixed(2)}`;
  if (!entries.length) {
    itemsNode.innerHTML = '<p class="cart-empty">Your cart is empty. Add a digital kit to get started.</p>';
  } else {
    itemsNode.innerHTML = entries.map(([key, qty]) => {
      const item = products[key];
      return `<div class="cart-item"><div><b>${item.title}</b><small>$${item.price} × ${qty}</small></div><div class="quantity-controls"><button type="button" data-qty="${key}" data-delta="-1" aria-label="Remove one">−</button><span>${qty}</span><button type="button" data-qty="${key}" data-delta="1" aria-label="Add one">+</button></div><strong>$${(item.price * qty).toFixed(2)}</strong></div>`;
    }).join("");
  }
  const lines = entries.map(([key, qty]) => `${products[key].title} — qty ${qty} — $${(products[key].price * qty).toFixed(2)}`);
  const body = `Hello SecuMarket,\n\nI would like to request the following order:\n${lines.join("\n")}\n\nProposed total: $${total.toFixed(2)}\n\nPlease confirm product availability, final price, delivery details and lawful payment options before I make any payment.\n\nName:\nCountry for legal/payment eligibility (if required):\n`;
  orderLink.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("SecuMarket order request")}&body=${encodeURIComponent(body)}`;
  checkoutButton.disabled = entries.length === 0;
  checkoutButton.classList.toggle("disabled", entries.length === 0);
  orderLink.setAttribute("aria-disabled", entries.length ? "false" : "true");
  orderLink.classList.toggle("disabled", !entries.length);
}
document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const product = products[button.dataset.product];
    if (!product) return;
    title.textContent = product.title;
    description.textContent = product.description;
    dialog.showModal();
  });
});
document.querySelectorAll("[data-add]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.add;
    if (!products[key]) return;
    cart.set(key, (cart.get(key) || 0) + 1);
    renderCart();
    button.textContent = "Added ✓";
    window.setTimeout(() => { button.textContent = "Add to cart +"; }, 1200);
  });
});
itemsNode.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty]");
  if (!button) return;
  const key = button.dataset.qty;
  const next = (cart.get(key) || 0) + Number(button.dataset.delta);
  if (next <= 0) cart.delete(key); else cart.set(key, next);
  renderCart();
});
document.getElementById("cart-open").addEventListener("click", () => {
  document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
checkoutButton.addEventListener("click", () => {
  const entries = [...cart.entries()];
  if (!entries.length) return;
  const total = entries.reduce((sum, [key, qty]) => sum + products[key].price * qty, 0);
  checkoutSummary.innerHTML = entries.map(([key, qty]) => `<div class="checkout-line"><span>${products[key].title} × ${qty}</span><b>${(products[key].price * qty).toFixed(2)}</b></div>`).join("") + `<div class="checkout-line checkout-total"><span>Proposed total</span><b>${total.toFixed(2)}</b></div>`;
  checkoutDialog.showModal();
});
document.querySelectorAll(".checkout-close").forEach((button) => button.addEventListener("click", () => checkoutDialog.close()));
checkoutDialog.addEventListener("click", (event) => { if (event.target === checkoutDialog) checkoutDialog.close(); });
document.querySelector(".dialog-ok").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
document.getElementById("year").textContent = new Date().getFullYear();
renderCart();
