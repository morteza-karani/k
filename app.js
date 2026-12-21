const products = {
  starter: { title: "Security Assessment Starter Kit", description: "A structured workflow for authorized web and API assessments. The planned kit includes a written authorization and scope checklist, rules of engagement, a practical assessment checklist, a finding report outline and a remediation tracker." },
  report: { title: "Professional Pentest Report Template", description: "A consistent client-ready reporting structure with an executive summary, scope and methodology, severity guidance, finding details, evidence fields and remediation recommendations." },
  commerce: { title: "E-commerce Security Checklist", description: "A practical review guide covering account security, access control, checkout flows, API permissions, data protection and common storefront security controls." }
};
const dialog = document.getElementById("product-dialog");
const title = document.getElementById("dialog-title");
const description = document.getElementById("dialog-description");
document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const product = products[button.dataset.product];
    if (!product) return;
    title.textContent = product.title;
    description.textContent = product.description;
    dialog.showModal();
  });
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
document.querySelector(".dialog-ok").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.getElementById("year").textContent = new Date().getFullYear();