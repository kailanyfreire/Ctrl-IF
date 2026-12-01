/* ========================================
   CAMADA DE DADOS JSON (CTRL IF)
======================================== */

const CHAVE_STORAGE_ITENS = "ctrl_if_banco_json_v1";
const CAMINHO_JSON_INICIAL = "dados/itens.json";

export async function carregarBancoJson() {
  const salvoNoNavegador = localStorage.getItem(CHAVE_STORAGE_ITENS);

  if (salvoNoNavegador) {
    try {
      const dadosParseados = JSON.parse(salvoNoNavegador);
      if (Array.isArray(dadosParseados.itens)) {
        return dadosParseados;
      }
    } catch (erro) {
      console.warn("JSON inválido no localStorage, recarregando arquivo inicial:", erro);
    }
  }

  const resposta = await fetch(CAMINHO_JSON_INICIAL);
  if (!resposta.ok) {
    throw new Error(`Falha ao carregar ${CAMINHO_JSON_INICIAL}: ${resposta.status}`);
  }

  const dadosIniciais = await resposta.json();
  salvarBancoJson(dadosIniciais);
  return dadosIniciais;
}

export function salvarBancoJson(dados) {
  localStorage.setItem(CHAVE_STORAGE_ITENS, JSON.stringify(dados, null, 2));
}

export function exportarJsonParaDownload(dados, nomeArquivo = "ctrl-if-dados.json") {
  const jsonFormatado = JSON.stringify(dados, null, 2);
  const blob = new Blob([jsonFormatado], { type: "application/json;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = nomeArquivo;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}