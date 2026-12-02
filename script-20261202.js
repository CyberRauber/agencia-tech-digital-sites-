const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  primaryNav?.classList.toggle("is-open", !isOpen);
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menu");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && primaryNav?.classList.contains("is-open")) {
    primaryNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menu");
    menuToggle?.focus();
  }
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const previews = {
  site: {
    address: "seunegocio.com.br",
    brand: "nativa.",
    kicker: "SEU ESPAÇO, SEU MOMENTO",
    title: "Uma experiência<br>feita para você.",
    copy: "Apresente seus serviços com clareza e convide as pessoas para o próximo passo.",
    cta: "Conheça o espaço ↗",
    footnote: "INFORMAÇÃO, CONFIANÇA E CONTATO",
    label: "Site institucional",
    description: "Uma apresentação profissional, clara e fácil de navegar.",
    link: "demonstracoes.html#site",
    tab: "tab-site",
    className: "preview-site",
    index: "01 / 03"
  },
  loja: {
    address: "casagrao.com.br",
    brand: "casa grão",
    kicker: "ESCOLHAS COM ORIGEM",
    title: "Sua próxima<br>descoberta.",
    copy: "Um catálogo organizado para encontrar produtos e seguir até a compra.",
    cta: "Ver produtos ↗",
    footnote: "CATÁLOGO, CARRINHO E COMPRA",
    label: "Loja virtual",
    description: "Produtos organizados e uma jornada de compra simples.",
    link: "demonstracoes.html#loja",
    tab: "tab-loja",
    className: "preview-shop",
    index: "02 / 03"
  },
  sistema: {
    address: "painel.suaempresa.com",
    brand: "fluxo.",
    kicker: "CONTROLE SEM PLANILHAS SOLTAS",
    title: "Tudo em ordem.<br>Mais clareza.",
    copy: "Informações e rotinas organizadas em um painel feito para sua operação.",
    cta: "Ver painel ↗",
    footnote: "DADOS, ROTINAS E ACOMPANHAMENTO",
    label: "Sistema personalizado",
    description: "Uma interface de gestão para acompanhar o que importa.",
    link: "demonstracoes.html#sistema",
    tab: "tab-sistema",
    className: "preview-system",
    index: "03 / 03"
  }
};

const previewTabs = document.querySelectorAll("[data-preview]");
const previewPanel = document.querySelector("#preview-panel");
const previewCanvas = document.querySelector("#preview-canvas");
const previewAddress = document.querySelector("[data-preview-address]");
const previewBrand = document.querySelector("[data-preview-brand]");
const previewKicker = document.querySelector("[data-preview-kicker]");
const previewTitle = document.querySelector("[data-preview-title]");
const previewCopy = document.querySelector("[data-preview-copy]");
const previewCta = document.querySelector("[data-preview-cta]");
const previewFootnote = document.querySelector("[data-preview-footnote]");
const previewLabel = document.querySelector("[data-preview-label]");
const previewDescription = document.querySelector("[data-preview-description]");
const previewLink = document.querySelector("#preview-link");
const previewIndex = document.querySelector(".showcase-index");

function setPreview(name, focusTab = false) {
  const item = previews[name];
  if (!item || !previewCanvas) return;

  previewCanvas.className = "preview-canvas " + item.className;
  previewAddress.textContent = item.address;
  previewBrand.textContent = item.brand;
  previewKicker.textContent = item.kicker;
  previewTitle.innerHTML = item.title;
  previewCopy.textContent = item.copy;
  previewCta.textContent = item.cta;
  previewFootnote.textContent = item.footnote;
  previewLabel.textContent = item.label;
  previewDescription.textContent = item.description;
  previewLink.href = item.link;
  previewIndex.textContent = item.index;
  previewPanel.setAttribute("aria-labelledby", item.tab);

  previewTabs.forEach((tab) => {
    const active = tab.dataset.preview === name;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active && focusTab) tab.focus();
  });
}

previewTabs.forEach((tab) => {
  tab.addEventListener("click", () => setPreview(tab.dataset.preview));
  tab.addEventListener("keydown", (event) => {
    const order = ["site", "loja", "sistema"];
    const current = order.indexOf(tab.dataset.preview);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % order.length;
    if (event.key === "ArrowLeft") next = (current + order.length - 1) % order.length;
    if (next !== current) {
      event.preventDefault();
      setPreview(order[next], true);
    }
  });
});

const serviceSelect = document.querySelector("#servico");
document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    if (serviceSelect) serviceSelect.value = link.dataset.service;
  });
});

const params = new URLSearchParams(window.location.search);
const requestedService = params.get("servico");
if (requestedService && serviceSelect) {
  const matchingOption = Array.from(serviceSelect.options).find((option) => option.textContent.trim() === requestedService);
  if (matchingOption) serviceSelect.value = matchingOption.value || matchingOption.textContent;
}

const form = document.querySelector("#brief");
const feedback = document.querySelector("#feedback");
const fallbackLink = document.querySelector("#whatsapp-fallback");
const whatsappNumber = "5549999533569";

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    "Olá! Gostaria de conversar sobre um projeto com a Agência Tech Digital Sites.",
    "",
    "Nome: " + data.get("nome"),
    "Empresa: " + (data.get("empresa") || "Não informado"),
    "Solução: " + data.get("servico"),
    "Projeto: " + (data.get("mensagem") || "Gostaria de entender as possibilidades.")
  ].join("\n");

  const url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
  if (fallbackLink) {
    fallbackLink.href = url;
    fallbackLink.hidden = false;
  }
  if (feedback) {
    feedback.textContent = "O WhatsApp foi aberto com sua mensagem pronta. Revise os dados e toque em enviar no aplicativo.";
  }

  window.open(url, "_blank", "noopener,noreferrer");
});