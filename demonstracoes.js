const toast = document.querySelector("#demo-toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3600);
}

document.querySelectorAll("[data-demo-message]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast("Interação de demonstração. Em um projeto contratado, esta ação pode ser conectada ao agendamento ou atendimento real.");
  });
});

let cartCount = 0;
let cartTotal = 0;
const cartCountElement = document.querySelector("#cart-count");
const cartTotalElement = document.querySelector("#cart-total");
const cartFeedback = document.querySelector("#cart-feedback");

document.querySelectorAll("[data-add-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name || "Produto";
    const price = Number(button.dataset.price || 0);
    cartCount += 1;
    cartTotal += price;
    cartCountElement.textContent = String(cartCount);
    cartTotalElement.textContent = cartTotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    cartFeedback.textContent = cartCount + (cartCount === 1 ? " item adicionado à sacola. Último: " : " itens na sacola. Último: ") + name + ".";
    showToast(name + " adicionado à sacola demonstrativa.");
  });
});

document.querySelector("[data-demo-checkout]")?.addEventListener("click", () => {
  if (cartCount === 0) {
    showToast("Adicione um produto à sacola para visualizar esta etapa.");
    return;
  }
  showToast("Checkout demonstrativo: pagamentos, frete e pedidos ainda não estão conectados.");
});

const searchInput = document.querySelector("#contact-search");
const rows = Array.from(document.querySelectorAll("#contact-rows tr"));
const filterButtons = document.querySelectorAll("[data-filter]");
const tableCount = document.querySelector("#table-count");
const tableEmpty = document.querySelector("#table-empty");
let activeFilter = "todos";

function filterContacts() {
  const term = (searchInput?.value || "").trim().toLocaleLowerCase("pt-BR");
  let visible = 0;
  rows.forEach((row) => {
    const matchesStatus = activeFilter === "todos" || row.dataset.status === activeFilter;
    const matchesText = row.textContent.toLocaleLowerCase("pt-BR").includes(term);
    const show = matchesStatus && matchesText;
    row.hidden = !show;
    if (show) visible += 1;
  });
  if (tableCount) tableCount.textContent = visible + (visible === 1 ? " registro" : " registros");
  if (tableEmpty) tableEmpty.hidden = visible !== 0;
}

searchInput?.addEventListener("input", filterContacts);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    filterContacts();
  });
});

document.querySelector("#flow-refresh")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const now = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  button.textContent = "Atualizado às " + now;
  showToast("Painel demonstrativo atualizado. Os dados exibidos continuam sendo ilustrativos.");
});

const currentYear = document.querySelector("#demo-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());