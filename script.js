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
