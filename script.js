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
