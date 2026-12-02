const temaBtn = document.getElementById("temaBtn");
function aplicarTema(claro) {
  document.documentElement.dataset.tema = claro ? "claro" : "escuro";
  const acao = claro ? "Ativar tema escuro" : "Ativar tema claro";
  temaBtn.setAttribute("aria-label", acao);
  temaBtn.title = acao;
}
try {
  aplicarTema(localStorage.getItem("tema") === "claro");
} catch {
  aplicarTema(false);
}
temaBtn.hidden = false;
temaBtn.addEventListener("click", () => {
  const claro = document.documentElement.dataset.tema !== "claro";
  aplicarTema(claro);
  try {
    localStorage.setItem("tema", claro ? "claro" : "escuro");
  } catch {
    // A alternância continua disponível quando o armazenamento está bloqueado.
  }
});

const cards = [...document.querySelectorAll(".projetos .card")];
const projetos = cards.map(card => ({
  card,
  tecnologias: [...card.querySelectorAll(".tags li")].map(tag => tag.textContent)
}));
const filtro = document.getElementById("tecnologia");
const resultado = document.getElementById("resultadoFiltro");
const tecnologias = [...new Set(projetos.flatMap(projeto => projeto.tecnologias))];
tecnologias.sort((a, b) => a.localeCompare(b, "pt-BR"));

for (const tecnologia of tecnologias) {
  filtro.add(new Option(tecnologia, tecnologia));
}

filtro.addEventListener("change", () => {
  let total = 0;
  for (const projeto of projetos) {
    const exibir = !filtro.value || projeto.tecnologias.includes(filtro.value);
    projeto.card.hidden = !exibir;
    if (exibir) total += 1;
  }
  resultado.textContent = total === 1 ? "1 projeto encontrado" : total + " projetos encontrados";
});

document.getElementById("filtroProjetos").hidden = false;

const detalhes = document.getElementById("detalhesProjeto");
const tituloDetalhes = document.getElementById("tituloDetalhes");
const estadoDetalhes = document.getElementById("estadoDetalhes");
const textoDetalhes = document.getElementById("textoDetalhes");
const tagsDetalhes = document.getElementById("tagsDetalhes");
const imagemDetalhes = document.getElementById("imagemDetalhes");
const linkDetalhes = document.getElementById("linkDetalhes");

for (const card of cards) {
  const titulo = card.querySelector("h3").textContent;
  const botao = document.createElement("button");
  botao.className = "abrirDetalhes";
  botao.type = "button";
  botao.textContent = "Ver detalhes";
  botao.setAttribute("aria-label", "Ver detalhes de " + titulo);
  botao.setAttribute("aria-haspopup", "dialog");
  botao.addEventListener("click", () => {
    tituloDetalhes.textContent = titulo;
    estadoDetalhes.textContent = card.querySelector(".estadoProjeto")?.textContent ?? "";
    estadoDetalhes.hidden = !estadoDetalhes.textContent;
    detalhes.scrollTop = 0;
    textoDetalhes.textContent = card.querySelector(".descricaoCard").textContent;
    tagsDetalhes.replaceChildren(...[...card.querySelectorAll(".tags li")].map(tag => tag.cloneNode(true)));
    imagemDetalhes.replaceChildren(card.querySelector("template").content.cloneNode(true));
    linkDetalhes.href = card.querySelector(".repositorio").href;
    detalhes.showModal();
  });
  card.appendChild(botao);
}

detalhes.addEventListener("click", evento => {
  if (evento.target !== detalhes) return;
  const area = detalhes.getBoundingClientRect();
  if (evento.clientX < area.left || evento.clientX > area.right ||
      evento.clientY < area.top || evento.clientY > area.bottom) {
    detalhes.close();
  }
});

for (const atalho of document.querySelectorAll("[data-tecnologia]")) {
  atalho.disabled = false;
  atalho.addEventListener("click", () => {
    filtro.value = atalho.dataset.tecnologia;
    filtro.dispatchEvent(new Event("change"));
    filtro.focus({ preventScroll: true });
    document.getElementById("projetos").scrollIntoView();
  });
}
