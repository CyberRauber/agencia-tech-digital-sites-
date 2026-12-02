const menu=document.querySelector(".menu");
const nav=document.querySelector("nav");
menu?.addEventListener("click",()=>{
  const open=menu.getAttribute("aria-expanded")==="true";
  menu.setAttribute("aria-expanded",String(!open));
  nav.classList.toggle("open",!open);
  menu.textContent=open?"☰":"×";
});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");
  menu?.setAttribute("aria-expanded","false");
  menu.textContent="☰";
}));
document.querySelector("#year").textContent=new Date().getFullYear();

const form=document.querySelector("#brief");
const feedback=document.querySelector("#feedback");
const submitButton=form?.querySelector('button[type="submit"]');
if(submitButton) submitButton.innerHTML='Enviar pelo WhatsApp ↗';
if(feedback) feedback.textContent='Ao continuar, o WhatsApp será aberto com sua mensagem pronta para enviar.';
form?.addEventListener("submit",e=>{
  e.preventDefault();
  if(!form.reportValidity()) return;
  const d=new FormData(form);
  const msg=[
    "Olá! Gostaria de conversar sobre um projeto.",
    "",
    `Nome: ${d.get("nome")}`,
    `Empresa: ${d.get("empresa")||"Não informado"}`,
    `Solução: ${d.get("servico")}`,
    `Ideia: ${d.get("mensagem")||"Gostaria de entender as possibilidades."}`
  ].join("\n");
  const whatsappUrl="https://wa.me/5549999533569?text="+encodeURIComponent(msg);
  window.open(whatsappUrl,"_blank","noopener,noreferrer");
});