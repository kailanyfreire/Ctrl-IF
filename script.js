/* ========================================
   CTRL IF — JAVASCRIPT
   Sistema de Achados e Perdidos do IFSP
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ========================================
     1. CONFIGURAÇÃO E DADOS INICIAIS
  ======================================== */

  const SENHA_CAE = "cae2026";
  const CHAVE_SESSAO_CAE = "ctrl_if_cae_autenticado";

  // Status possíveis: "pendente" (aguardando CAE), "aprovado" (no mural), "devolvido" (entregue ao dono)
  const ITENS_INICIAIS = [
    {
      id: 1,
      nome: "Garrafa",
      categoria: "Garrafa",
      local: "Bloco B, Sala 106",
      data: "25/09/2026",
      status: "pendente",
      descricao: "Garrafa transparente com inscrição H2O e tampa metálica prateada.",
      imagem: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      nome: "Chave",
      categoria: "Chave",
      local: "Bloco D, Sala 105",
      data: "14/10/2026",
      status: "pendente",
      descricao: "Molho com chaves prateadas encontrado próximo à sala.",
      imagem: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 3,
      nome: "Pen Drive",
      categoria: "Eletrônico",
      local: "Bloco D, Sala 107",
      data: "25/09/2026",
      status: "aprovado",
      descricao: "Pen drive preto retrátil encontrado na sala.",
      imagem: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 4,
      nome: "Estojo rosa",
      categoria: "Material",
      local: "Bloco B, Sala 100",
      data: "25/09/2026",
      status: "aprovado",
      descricao: "Estojo de tecido rosa com estampa.",
      imagem: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 5,
      nome: "Mochila rosa",
      categoria: "Vestuário",
      local: "Pátio principal",
      data: "27/10/2026",
      status: "aprovado",
      descricao: "Mochila rosa encontrada no pátio principal.",
      imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 6,
      nome: "Relógio",
      categoria: "Outros",
      local: "Biblioteca",
      data: "25/10/2026",
      status: "aprovado",
      descricao: "Relógio encontrado próximo às mesas de estudo.",
      imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 7,
      nome: "Óculos de sol",
      categoria: "Outros",
      local: "Cantina",
      data: "29/10/2026",
      status: "aprovado",
      descricao: "Óculos escuros encontrados na cantina.",
      imagem: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 8,
      nome: "Headphone",
      categoria: "Eletrônico",
      local: "Laboratório 3",
      data: "02/11/2026",
      status: "aprovado",
      descricao: "Fone de ouvido encontrado no laboratório.",
      imagem: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 9,
      nome: "Caderno",
      categoria: "Material",
      local: "Bloco C, Sala 202",
      data: "05/11/2026",
      status: "devolvido",
      descricao: "Caderno devolvido ao estudante na CAE.",
      imagem: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 10,
      nome: "Carteira",
      categoria: "Documentos",
      local: "Quadra Poliesportiva",
      data: "08/11/2026",
      status: "devolvido",
      descricao: "Carteira entregue ao proprietário após conferência de documento.",
      imagem: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=80"
    }
  ];

  let itensSessao = [...ITENS_INICIAIS];
  let proximoIdItem = ITENS_INICIAIS.length + 1;
  let caeAutenticada = sessionStorage.getItem(CHAVE_SESSAO_CAE) === "true";

  /* ========================================
     2. AUXILIARES DE FILTRAGEM DE STATUS
  ======================================== */

  function obterItensPublicos() {
    return itensSessao.filter((item) => item.status === "aprovado");
  }

  function obterItensPendentes() {
    return itensSessao.filter((item) => item.status === "pendente");
  }

  function obterSlidesCarrossel() {
    return obterItensPublicos().map((item) => ({
      itemId: item.id,
      imagem: item.imagem,
      descricao: `${item.nome} encontrado(a)`
    }));
  }

  let itensCarrossel = obterSlidesCarrossel();

  /* ========================================
     3. ELEMENTOS PRINCIPAIS
  ======================================== */

  const TELAS = document.querySelectorAll("[data-tela]");
  const BOTAO_VOLTAR_FIXO = document.querySelector(".back-corner-btn");
  const BARRA_LATERAL_RECOLHIDA = document.getElementById("barraLateralRecolhida");
  const MARCA_TOPO = document.getElementById("marcaTopo");
  const CAMPUS_TOPO = document.getElementById("campusTopo");
  const SELO_ADMIN_ATIVO = document.getElementById("seloAdminAtivo");

  const MENU_LATERAL = document.getElementById("gavetaMenu");
  const FUNDO_MENU = document.getElementById("fundoEscuro");

  const BOTAO_ABRIR_MENU = document.getElementById("botaoAbrirMenu");
  const BOTAO_FECHAR_MENU = document.getElementById("botaoFecharMenu");

  const BOTAO_IMAGEM_CARROSSEL = document.getElementById("botaoItemCarrossel");
  const IMAGEM_CARROSSEL = document.getElementById("imagemCarrossel");
  const BOTAO_ANTERIOR = document.getElementById("botaoSlideAnterior");
  const BOTAO_PROXIMO = document.getElementById("botaoProximoSlide");
  const PONTOS_CARROSSEL = document.getElementById("pontosCarrossel");

  const FORMULARIO_BUSCA = document.getElementById("formularioBusca");
  const CAMPO_BUSCA = document.getElementById("campoBusca");

  const GRADE_ITENS = document.getElementById("gradeItens");
  const CONTADOR_ITENS = document.getElementById("contadorItens");
  const BOTAO_LIMPAR_FILTRO = document.getElementById("botaoLimparFiltro");

  const FORMULARIO_PUBLICACAO = document.getElementById("formularioPublicacao");
  const CAMPO_FOTO = document.getElementById("campoFoto");
  const FOTO_PREVIA = document.getElementById("fotoPrevia");
  const ESPACO_FOTO = document.getElementById("espacoFoto");
  const ERRO_FOTO = document.getElementById("erroFoto");

  const BOTAO_CANCELAR_PUBLICACAO = document.getElementById("botaoCancelarPublicacao");

  const MODAL_CONFIRMACAO = document.getElementById("modalConfirmacao");
  const BOTAO_OK_MODAL = document.getElementById("botaoOkModal");

  // Elementos do Painel da CAE e Login
  const MODAL_LOGIN_CAE = document.getElementById("modalLoginCae");
  const FORMULARIO_LOGIN_CAE = document.getElementById("formularioLoginCae");
  const CAMPO_SENHA_CAE = document.getElementById("campoSenhaCae");
  const BOTAO_ALTERNAR_SENHA = document.getElementById("botaoAlternarSenha");
  const ICONE_OLHO_OCULTO = document.getElementById("iconeOlhoOculto");
  const ICONE_OLHO_ABERTO = document.getElementById("iconeOlhoAberto");
  const ERRO_LOGIN_CAE = document.getElementById("erroLoginCae");
  const BOTAO_CANCELAR_LOGIN_CAE = document.getElementById("botaoCancelarLoginCae");
  const BOTAO_SAIR_CAE = document.getElementById("botaoSairCae");

  const GRADE_SOLICITACOES = document.getElementById("gradeSolicitacoes");
  const CONTADOR_SOLICITACOES = document.getElementById("contadorSolicitacoes");
  const GRADE_ACHADOS_CAE = document.getElementById("gradeAchadosCae");
  const CONTADOR_ACHADOS_CAE = document.getElementById("contadorAchadosCae");
  const BOTAO_ABRIR_RELATORIO = document.getElementById("botaoAbrirRelatorio");

  // Modal de edição/gestão de item
  const MODAL_GERENCIAR_ITEM = document.getElementById("modalGerenciarItem");
  const FORMULARIO_EDITAR_ITEM = document.getElementById("formularioEditarItem");
  const BOTAO_CANCELAR_EDICAO = document.getElementById("botaoCancelarEdicao");
  const BOTAO_EXCLUIR_ITEM = document.getElementById("botaoExcluirItem");
  const BOTAO_MARCAR_DEVOLVIDO = document.getElementById("botaoMarcarDevolvido");

  // Elementos do Relatório
  const FILTRO_STATUS_RELATORIO = document.getElementById("filtroStatusRelatorio");
  const FILTRO_CATEGORIA_RELATORIO = document.getElementById("filtroCategoriaRelatorio");
  const CORPO_TABELA_RELATORIO = document.getElementById("corpoTabelaRelatorio");
  const BOTAO_IMPRIMIR_RELATORIO = document.getElementById("botaoImprimirRelatorio");
  const BOTAO_EXPORTAR_CSV = document.getElementById("botaoExportarCsv");

  /* ========================================
     4. VARIÁVEIS DE CONTROLE
  ======================================== */

  let rotaAtual = "inicio";
  let rotaPendentePosLogin = null;
  let pilhaRotas = [];
  let ignorarProximoHash = false;
  let indiceCarrossel = 0;
  let intervaloCarrossel = null;
  let ultimoElementoComFoco = null;

  /* ========================================
     5. NAVEGAÇÃO E PROTEÇÃO DE ROTAS CAE
  ======================================== */

  const ROTAS_VALIDAS = ["inicio", "publicar", "recentes", "detalhe", "sobre", "painel", "relatorio"];
  const ROTAS_RESTRITAS = ["painel", "relatorio"];

  function atualizarSeloAdmin() {
    if (SELO_ADMIN_ATIVO) {
      SELO_ADMIN_ATIVO.hidden = !caeAutenticada;
    }
  }

  function atualizarNavegacaoAtiva(rota) {
    const rotaDestaque =
      rota === "detalhe" ? "recentes" : rota === "relatorio" ? "painel" : rota;

    document.querySelectorAll(".mobile-nav-item, .drawer-item").forEach((link) => {
      const ativo = link.dataset.rota === rotaDestaque;
      link.classList.toggle("is-active", ativo);
      if (ativo) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

 function definirVisibilidadeSenha(visivel) {
    CAMPO_SENHA_CAE.type = visivel ? "text" : "password";
    BOTAO_ALTERNAR_SENHA.setAttribute("aria-pressed", String(visivel));
    BOTAO_ALTERNAR_SENHA.setAttribute("aria-label", visivel ? "Ocultar senha" : "Mostrar senha");
    BOTAO_ALTERNAR_SENHA.setAttribute("title", visivel ? "Ocultar senha" : "Mostrar senha");
    // Senha oculta -> mostra olho cortado; senha visível -> mostra olho aberto
    ICONE_OLHO_OCULTO.classList.toggle("icone-oculto", visivel);
    ICONE_OLHO_ABERTO.classList.toggle("icone-oculto", !visivel);
  }

  function abrirModalLoginCae(rotaDestino) {
    rotaPendentePosLogin = rotaDestino || "painel";
    ERRO_LOGIN_CAE.hidden = true;
    FORMULARIO_LOGIN_CAE.reset();
    definirVisibilidadeSenha(false);
    MODAL_LOGIN_CAE.hidden = false;
    CAMPO_SENHA_CAE.focus();
  }

  function fecharModalLoginCae() {
    MODAL_LOGIN_CAE.hidden = true;
    ERRO_LOGIN_CAE.hidden = true;
    FORMULARIO_LOGIN_CAE.reset();
    definirVisibilidadeSenha(false);
  }

  function mostrarTela(rota) {
    if (!ROTAS_VALIDAS.includes(rota)) {
      rota = "inicio";
    }

    if (ROTAS_RESTRITAS.includes(rota) && !caeAutenticada) {
      abrirModalLoginCae(rota);
      return;
    }

    rotaAtual = rota;
    const telaInicial = rota === "inicio";

    TELAS.forEach((tela) => {
      const telaAtiva = tela.dataset.tela === rota;
      tela.hidden = !telaAtiva;
      tela.classList.toggle("is-active", telaAtiva);
    });

    document.body.classList.toggle("is-subpage", !telaInicial);
    if (BOTAO_VOLTAR_FIXO) BOTAO_VOLTAR_FIXO.hidden = telaInicial;
    if (BARRA_LATERAL_RECOLHIDA) BARRA_LATERAL_RECOLHIDA.hidden = !telaInicial;
    if (MARCA_TOPO) MARCA_TOPO.hidden = !telaInicial;
    if (CAMPUS_TOPO) CAMPUS_TOPO.hidden = !telaInicial;

    if (rota === "painel") {
      renderizarPainelCae();
    } else if (rota === "relatorio") {
      renderizarRelatorio();
    }

    atualizarNavegacaoAtiva(rota);
    atualizarSeloAdmin();
    window.scrollTo({ top: 0, behavior: "instant" });

    const TITULOS = {
      inicio: "Ctrl IF - Início",
      publicar: "Ctrl IF - Publicar um achado",
      recentes: "Ctrl IF - Itens recentes",
      detalhe: "Ctrl IF - Item",
      sobre: "Ctrl IF - Sobre o CTRL IF",
      painel: "Ctrl IF - Painel da CAE",
      relatorio: "Ctrl IF - Relatório"
    };

    document.title = TITULOS[rota] || "Ctrl IF";

    fecharMenu();
  }

  function atualizarHash(novaRota) {
    const hashAlvo = `#${novaRota}`;
    if (window.location.hash !== hashAlvo) {
      ignorarProximoHash = true;
      window.location.hash = hashAlvo;
    }
  }

  function navegar(rota) {
    if (!ROTAS_VALIDAS.includes(rota)) {
      return;
    }

    if (ROTAS_RESTRITAS.includes(rota) && !caeAutenticada) {
      fecharMenu();
      abrirModalLoginCae(rota);
      return;
    }

    if (rota === rotaAtual) {
      fecharMenu();
      return;
    }

    pilhaRotas.push(rotaAtual);
    mostrarTela(rota);
    atualizarHash(rota);
  }

  function voltarTela() {
    const rotaAnterior = pilhaRotas.pop() || "inicio";
    mostrarTela(rotaAnterior);
    atualizarHash(rotaAnterior);
  }

  window.addEventListener("hashchange", () => {
    if (ignorarProximoHash) {
      ignorarProximoHash = false;
      return;
    }

    const rotaHash = window.location.hash.replace("#", "") || "inicio";
    const rotaSegura = ROTAS_VALIDAS.includes(rotaHash) ? rotaHash : "inicio";

    if (ROTAS_RESTRITAS.includes(rotaSegura) && !caeAutenticada) {
      atualizarHash(rotaAtual);
      abrirModalLoginCae(rotaSegura);
      return;
    }

    if (rotaSegura !== rotaAtual) {
      pilhaRotas.push(rotaAtual);
    }

    mostrarTela(rotaSegura);
  });

  document.querySelectorAll("[data-voltar]").forEach((botao) => {
    botao.addEventListener("click", voltarTela);
  });

  const rotaInicial = window.location.hash.replace("#", "") || "inicio";
  if (ROTAS_RESTRITAS.includes(rotaInicial) && !caeAutenticada) {
    mostrarTela("inicio");
    atualizarHash("inicio");
  } else {
    mostrarTela(ROTAS_VALIDAS.includes(rotaInicial) ? rotaInicial : "inicio");
  }

  /* ========================================
     6. LOGIN E LOGOUT DA CAE
  ======================================== */

  BOTAO_ALTERNAR_SENHA.addEventListener("click", () => {
    const estaVisivel = CAMPO_SENHA_CAE.type === "text";
    definirVisibilidadeSenha(!estaVisivel);
    CAMPO_SENHA_CAE.focus();
  });

  FORMULARIO_LOGIN_CAE.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const senhaDigitada = CAMPO_SENHA_CAE.value.trim();

    if (senhaDigitada !== SENHA_CAE) {
      ERRO_LOGIN_CAE.hidden = false;
      CAMPO_SENHA_CAE.select();
      return;
    }

    caeAutenticada = true;
    sessionStorage.setItem(CHAVE_SESSAO_CAE, "true");
    fecharModalLoginCae();
    atualizarSeloAdmin();

    const destino = rotaPendentePosLogin || "painel";
    rotaPendentePosLogin = null;
    navegar(destino);
  });

  BOTAO_CANCELAR_LOGIN_CAE.addEventListener("click", fecharModalLoginCae);

  MODAL_LOGIN_CAE.addEventListener("click", (evento) => {
    if (evento.target === MODAL_LOGIN_CAE) {
      fecharModalLoginCae();
    }
  });

  BOTAO_SAIR_CAE.addEventListener("click", () => {
    caeAutenticada = false;
    sessionStorage.removeItem(CHAVE_SESSAO_CAE);
    atualizarSeloAdmin();
    pilhaRotas = [];
    mostrarTela("inicio");
    atualizarHash("inicio");
  });

  /* ========================================
     7. MENU LATERAL
  ======================================== */

  function abrirMenu() {
    ultimoElementoComFoco = document.activeElement;

    MENU_LATERAL.setAttribute("aria-hidden", "false");
    FUNDO_MENU.hidden = false;

    BOTAO_ABRIR_MENU.setAttribute("aria-expanded", "true");
    BOTAO_FECHAR_MENU.setAttribute("aria-expanded", "true");

    BOTAO_FECHAR_MENU.focus();
  }

  function fecharMenu() {
    MENU_LATERAL.setAttribute("aria-hidden", "true");
    FUNDO_MENU.hidden = true;

    BOTAO_ABRIR_MENU.setAttribute("aria-expanded", "false");
    BOTAO_FECHAR_MENU.setAttribute("aria-expanded", "false");
  }

  BOTAO_ABRIR_MENU.addEventListener("click", abrirMenu);

  BOTAO_FECHAR_MENU.addEventListener("click", () => {
    fecharMenu();
    BOTAO_ABRIR_MENU.focus();
  });

  FUNDO_MENU.addEventListener("click", () => {
    fecharMenu();
    BOTAO_ABRIR_MENU.focus();
  });

  document.querySelectorAll("[data-rota]").forEach((link) => {
    link.addEventListener("click", (evento) => {
      evento.preventDefault();
      navegar(link.dataset.rota);
    });
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      if (!MODAL_LOGIN_CAE.hidden) {
        fecharModalLoginCae();
        return;
      }
      if (!MODAL_GERENCIAR_ITEM.hidden) {
        fecharModalGerenciarItem();
        return;
      }
      if (!MODAL_CONFIRMACAO.hidden) {
        fecharModal();
        return;
      }
      if (MENU_LATERAL.getAttribute("aria-hidden") === "false") {
        fecharMenu();
        if (ultimoElementoComFoco) {
          ultimoElementoComFoco.focus();
        } else {
          BOTAO_ABRIR_MENU.focus();
        }
      }
    }
  });

  /* ========================================
     8. EXIBIÇÃO DOS ITENS PÚBLICOS (MURAL)
  ======================================== */

  function criarMetadadosCartao(item) {
    const titulo = document.createElement("h2");
    titulo.textContent = item.nome;

    const local = document.createElement("p");
    local.className = "meta-line";
    local.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
      </svg>
    `;
    const localTexto = document.createElement("span");
    localTexto.textContent = item.local;
    local.appendChild(localTexto);

    const data = document.createElement("p");
    data.className = "meta-line";
    data.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    `;
    const dataTexto = document.createElement("span");
    dataTexto.textContent = item.data;
    data.appendChild(dataTexto);

    return { titulo, local, data };
  }

  function criarCartaoItemPublico(item) {
    const cartao = document.createElement("article");
    cartao.className = "item-card";
    cartao.tabIndex = 0;
    cartao.setAttribute("role", "button");
    cartao.setAttribute("aria-label", `Ver detalhes de ${item.nome}`);

    cartao.addEventListener("click", () => mostrarDetalhesItem(item));
    cartao.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        mostrarDetalhesItem(item);
      }
    });

    const media = document.createElement("div");
    media.className = "item-card-media";

    const badge = document.createElement("span");
    badge.className = "category-badge";
    badge.textContent = item.categoria;

    const imagem = document.createElement("img");
    imagem.src = item.imagem;
    imagem.alt = item.nome;
    imagem.loading = "lazy";

    media.append(badge, imagem);

    const conteudo = document.createElement("div");
    conteudo.className = "item-card-content";

    const { titulo, local, data } = criarMetadadosCartao(item);

    const rodape = document.createElement("div");
    rodape.className = "item-card-footer";

    const botaoDetalhes = document.createElement("button");
    botaoDetalhes.type = "button";
    botaoDetalhes.className = "details-link";
    botaoDetalhes.textContent = "mais detalhes";
    botaoDetalhes.addEventListener("click", (evento) => {
      evento.stopPropagation();
      mostrarDetalhesItem(item);
    });

    rodape.appendChild(botaoDetalhes);
    conteudo.append(titulo, local, data, rodape);
    cartao.append(media, conteudo);

    return cartao;
  }

  function renderizarItensPublicos(listaItens) {
    const itensPublicosTotais = obterItensPublicos();
    GRADE_ITENS.replaceChildren();
    CONTADOR_ITENS.textContent = `(${listaItens.length})`;
    BOTAO_LIMPAR_FILTRO.hidden = listaItens.length === itensPublicosTotais.length;

    if (listaItens.length === 0) {
      const mensagem = document.createElement("p");
      mensagem.className = "empty-message";
      mensagem.textContent = "Nenhum item encontrado. Tente buscar por outro nome ou local.";
      GRADE_ITENS.appendChild(mensagem);
      return;
    }

    listaItens.forEach((item) => {
      GRADE_ITENS.appendChild(criarCartaoItemPublico(item));
    });
  }

  renderizarItensPublicos(obterItensPublicos());

  /* ========================================
     9. PAINEL DA CAE (SOLICITAÇÕES E ACHADOS)
  ======================================== */

  function criarCartaoSolicitacaoCae(item) {
    const cartao = document.createElement("article");
    cartao.className = "item-card";

    const media = document.createElement("div");
    media.className = "item-card-media";

    const seloPendente = document.createElement("span");
    seloPendente.className = "pending-badge";
    seloPendente.textContent = "Aguardando aprovação";

    const imagem = document.createElement("img");
    imagem.src = item.imagem;
    imagem.alt = item.nome;
    imagem.loading = "lazy";

    media.append(seloPendente, imagem);

    const conteudo = document.createElement("div");
    conteudo.className = "item-card-content";

    const { titulo, local, data } = criarMetadadosCartao(item);

    const rodape = document.createElement("div");
    rodape.className = "item-card-footer";

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.className = "btn-outline btn-sm";
    botaoEditar.textContent = "Editar";
    botaoEditar.addEventListener("click", (evento) => {
      evento.stopPropagation();
      abrirModalGerenciarItem(item);
    });

    const botaoSubir = document.createElement("button");
    botaoSubir.type = "button";
    botaoSubir.className = "btn-primary btn-sm";
    botaoSubir.textContent = "Subir";
    botaoSubir.addEventListener("click", (evento) => {
      evento.stopPropagation();
      aprovarItemParaMural(item.id);
    });

    rodape.append(botaoEditar, botaoSubir);
    conteudo.append(titulo, local, data, rodape);
    cartao.append(media, conteudo);

    return cartao;
  }

  function criarCartaoAchadoCae(item) {
    const cartao = document.createElement("article");
    cartao.className = "item-card";

    const media = document.createElement("div");
    media.className = "item-card-media";

    const badge = document.createElement("span");
    badge.className = "category-badge";
    badge.textContent = item.categoria;

    const imagem = document.createElement("img");
    imagem.src = item.imagem;
    imagem.alt = item.nome;
    imagem.loading = "lazy";

    media.append(badge, imagem);

    const conteudo = document.createElement("div");
    conteudo.className = "item-card-content";

    const { titulo, local, data } = criarMetadadosCartao(item);

    const rodape = document.createElement("div");
    rodape.className = "item-card-footer";

    const botaoVer = document.createElement("button");
    botaoVer.type = "button";
    botaoVer.className = "btn-outline btn-sm";
    botaoVer.textContent = "Ver";
    botaoVer.addEventListener("click", (evento) => {
      evento.stopPropagation();
      abrirModalGerenciarItem(item);
    });

    rodape.appendChild(botaoVer);
    conteudo.append(titulo, local, data, rodape);
    cartao.append(media, conteudo);

    return cartao;
  }

  function aprovarItemParaMural(itemId) {
    itensSessao = itensSessao.map((item) =>
      item.id === itemId ? { ...item, status: "aprovado" } : item
    );
    sincronizarTodasAsTelas();
  }

  function renderizarPainelCae() {
    const pendentes = obterItensPendentes();
    const aprovados = obterItensPublicos();

    CONTADOR_SOLICITACOES.textContent = `(${pendentes.length})`;
    CONTADOR_ACHADOS_CAE.textContent = `(${aprovados.length})`;

    GRADE_SOLICITACOES.replaceChildren();
    if (pendentes.length === 0) {
      const vazio = document.createElement("p");
      vazio.className = "empty-message";
      vazio.textContent = "Nenhuma solicitação pendente de aprovação no momento.";
      GRADE_SOLICITACOES.appendChild(vazio);
    } else {
      pendentes.forEach((item) => {
        GRADE_SOLICITACOES.appendChild(criarCartaoSolicitacaoCae(item));
      });
    }

    GRADE_ACHADOS_CAE.replaceChildren();
    if (aprovados.length === 0) {
      const vazio = document.createElement("p");
      vazio.className = "empty-message";
      vazio.textContent = "Nenhum item publicado no mural no momento.";
      GRADE_ACHADOS_CAE.appendChild(vazio);
    } else {
      aprovados.forEach((item) => {
        GRADE_ACHADOS_CAE.appendChild(criarCartaoAchadoCae(item));
      });
    }
  }

  function sincronizarTodasAsTelas() {
    renderizarItensPublicos(obterItensPublicos());
    atualizarCarrosselComSessao();
    if (rotaAtual === "painel") {
      renderizarPainelCae();
    }
    if (rotaAtual === "relatorio") {
      renderizarRelatorio();
    }
  }

  /* ========================================
     10. MODAL DE EDIÇÃO / GESTÃO DE ITEM (CAE)
  ======================================== */

  function abrirModalGerenciarItem(item) {
    document.getElementById("editarItemId").value = item.id;
    document.getElementById("editarNomeItem").value = item.nome;
    document.getElementById("editarLocalItem").value = item.local;
    document.getElementById("editarCategoriaItem").value = item.categoria;
    document.getElementById("editarDetalhesItem").value = item.descricao || "";

    document.getElementById("tituloGerenciarItem").textContent =
      item.status === "pendente" ? "Editar solicitação" : "Gerenciar item publicado";

    BOTAO_MARCAR_DEVOLVIDO.hidden = item.status !== "aprovado";
    MODAL_GERENCIAR_ITEM.hidden = false;
    document.getElementById("editarNomeItem").focus();
  }

  function fecharModalGerenciarItem() {
    MODAL_GERENCIAR_ITEM.hidden = true;
    FORMULARIO_EDITAR_ITEM.reset();
  }

  FORMULARIO_EDITAR_ITEM.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const id = Number(document.getElementById("editarItemId").value);
    const nome = document.getElementById("editarNomeItem").value.trim();
    const local = document.getElementById("editarLocalItem").value.trim();
    const categoria = document.getElementById("editarCategoriaItem").value;
    const descricao = document.getElementById("editarDetalhesItem").value.trim();

    if (!nome || !local) {
      return;
    }

    itensSessao = itensSessao.map((item) =>
      item.id === id ? { ...item, nome, local, categoria, descricao } : item
    );

    fecharModalGerenciarItem();
    sincronizarTodasAsTelas();
  });

  BOTAO_EXCLUIR_ITEM.addEventListener("click", () => {
    const id = Number(document.getElementById("editarItemId").value);
    itensSessao = itensSessao.filter((item) => item.id !== id);
    fecharModalGerenciarItem();
    sincronizarTodasAsTelas();
  });

  BOTAO_MARCAR_DEVOLVIDO.addEventListener("click", () => {
    const id = Number(document.getElementById("editarItemId").value);
    itensSessao = itensSessao.map((item) =>
      item.id === id ? { ...item, status: "devolvido" } : item
    );
    fecharModalGerenciarItem();
    sincronizarTodasAsTelas();
  });

  BOTAO_CANCELAR_EDICAO.addEventListener("click", fecharModalGerenciarItem);

  MODAL_GERENCIAR_ITEM.addEventListener("click", (evento) => {
    if (evento.target === MODAL_GERENCIAR_ITEM) {
      fecharModalGerenciarItem();
    }
  });

  /* ========================================
     11. RELATÓRIO DE ACHADOS E PERDIDOS
  ======================================== */

  BOTAO_ABRIR_RELATORIO.addEventListener("click", () => {
    navegar("relatorio");
  });

  function obterItensFiltradosRelatorio() {
    const statusFiltro = FILTRO_STATUS_RELATORIO.value;
    const categoriaFiltro = FILTRO_CATEGORIA_RELATORIO.value;

    return itensSessao.filter((item) => {
      const bateStatus = statusFiltro === "todos" || item.status === statusFiltro;
      const bateCategoria = categoriaFiltro === "todas" || item.categoria === categoriaFiltro;
      return bateStatus && bateCategoria;
    });
  }

  function rotuloStatus(status) {
    const mapa = {
      pendente: "Aguardando aprovação",
      aprovado: "Disponível no mural",
      devolvido: "Devolvido ao aluno"
    };
    return mapa[status] || status;
  }

  function renderizarRelatorio() {
    document.getElementById("dataEmissaoRelatorio").textContent =
      `Emitido em ${formatarDataHoje()}`;

    const total = itensSessao.length;
    const pendentes = itensSessao.filter((i) => i.status === "pendente").length;
    const aprovados = itensSessao.filter((i) => i.status === "aprovado").length;
    const devolvidos = itensSessao.filter((i) => i.status === "devolvido").length;

    document.getElementById("kpiTotal").textContent = total;
    document.getElementById("kpiPendentes").textContent = pendentes;
    document.getElementById("kpiAprovados").textContent = aprovados;
    document.getElementById("kpiDevolvidos").textContent = devolvidos;

    const filtrados = obterItensFiltradosRelatorio();
    CORPO_TABELA_RELATORIO.replaceChildren();

    if (filtrados.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 6;
      td.textContent = "Nenhum registro encontrado para os filtros selecionados.";
      tr.appendChild(td);
      CORPO_TABELA_RELATORIO.appendChild(tr);
      return;
    }

    filtrados.forEach((item) => {
      const tr = document.createElement("tr");

      const tdId = document.createElement("td");
      tdId.textContent = `#${item.id}`;

      const tdNome = document.createElement("td");
      tdNome.textContent = item.nome;

      const tdCat = document.createElement("td");
      tdCat.textContent = item.categoria;

      const tdLocal = document.createElement("td");
      tdLocal.textContent = item.local;

      const tdData = document.createElement("td");
      tdData.textContent = item.data;

      const tdStatus = document.createElement("td");
      const pill = document.createElement("span");
      pill.className = `status-pill ${item.status}`;
      pill.textContent = rotuloStatus(item.status);
      tdStatus.appendChild(pill);

      tr.append(tdId, tdNome, tdCat, tdLocal, tdData, tdStatus);
      CORPO_TABELA_RELATORIO.appendChild(tr);
    });
  }

  FILTRO_STATUS_RELATORIO.addEventListener("change", renderizarRelatorio);
  FILTRO_CATEGORIA_RELATORIO.addEventListener("change", renderizarRelatorio);

  BOTAO_IMPRIMIR_RELATORIO.addEventListener("click", () => {
    window.print();
  });

  BOTAO_EXPORTAR_CSV.addEventListener("click", () => {
    const filtrados = obterItensFiltradosRelatorio();
    const cabecalho = ["ID", "Item", "Categoria", "Local encontrado", "Data", "Status", "Descricao"];

    const linhas = filtrados.map((item) => [
      item.id,
      `"${item.nome.replaceAll('"', '""')}"`,
      `"${item.categoria}"`,
      `"${item.local.replaceAll('"', '""')}"`,
      item.data,
      `"${rotuloStatus(item.status)}"`,
      `"${(item.descricao || "").replaceAll('"', '""')}"`
    ]);

    const conteudoCsv =
      "\uFEFF" + [cabecalho.join(";"), ...linhas.map((l) => l.join(";"))].join("\n");

    const blob = new Blob([conteudoCsv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `relatorio-ctrl-if-${formatarDataHoje().replaceAll("/", "-")}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });

  /* ========================================
     12. PESQUISA DE ITENS NO MURAL PÚBLICO
  ======================================== */

  FORMULARIO_BUSCA.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const termoBusca = CAMPO_BUSCA.value.trim().toLocaleLowerCase("pt-BR");

    if (!termoBusca) {
      CAMPO_BUSCA.focus();
      return;
    }

    const itensFiltrados = obterItensPublicos().filter((item) => {
      const nome = item.nome.toLocaleLowerCase("pt-BR");
      const categoria = item.categoria.toLocaleLowerCase("pt-BR");
      const local = item.local.toLocaleLowerCase("pt-BR");

      return (
        nome.includes(termoBusca) ||
        categoria.includes(termoBusca) ||
        local.includes(termoBusca)
      );
    });

    renderizarItensPublicos(itensFiltrados);
    navegar("recentes");
  });

  BOTAO_LIMPAR_FILTRO.addEventListener("click", () => {
    CAMPO_BUSCA.value = "";
    renderizarItensPublicos(obterItensPublicos());
  });

  document.querySelectorAll('[data-rota="recentes"]').forEach((link) => {
    link.addEventListener("click", () => {
      CAMPO_BUSCA.value = "";
      renderizarItensPublicos(obterItensPublicos());
    });
  });

  /* ========================================
     13. DETALHES DO ITEM
  ======================================== */

  function mostrarDetalhesItem(item) {
    if (!item) {
      return;
    }

    document.getElementById("tituloDetalhe").textContent = "Item";
    document.getElementById("nomeDetalhe").textContent = item.nome;
    document.getElementById("localDetalhe").textContent = item.local;
    document.getElementById("dataDetalhe").textContent = item.data;

    const imagemDetalhe = document.getElementById("imagemDetalhe");
    imagemDetalhe.src = item.imagem;
    imagemDetalhe.alt = item.nome;

    const descricao = document.getElementById("descricaoDetalhe");
    descricao.textContent = item.descricao || "";
    descricao.hidden = !item.descricao;

    navegar("detalhe");
  }

  /* ========================================
     14. CARROSSEL DE ITENS RECENTES
  ======================================== */

  function mostrarSlide(indice) {
    if (!itensCarrossel.length) {
      return;
    }

    indiceCarrossel = (indice + itensCarrossel.length) % itensCarrossel.length;
    const slide = itensCarrossel[indiceCarrossel];

    IMAGEM_CARROSSEL.src = slide.imagem;
    IMAGEM_CARROSSEL.alt = slide.descricao;

    PONTOS_CARROSSEL.querySelectorAll("button").forEach((ponto, indicePonto) => {
      ponto.setAttribute("aria-selected", indicePonto === indiceCarrossel ? "true" : "false");
      ponto.tabIndex = indicePonto === indiceCarrossel ? 0 : -1;
    });

    BOTAO_ANTERIOR.hidden = indiceCarrossel === 0;
  }

  function criarPontosCarrossel() {
    PONTOS_CARROSSEL.replaceChildren();

    itensCarrossel.forEach((slide, indice) => {
      const ponto = document.createElement("button");
      ponto.type = "button";
      ponto.setAttribute("role", "tab");
      ponto.setAttribute("aria-label", `Mostrar item ${indice + 1}`);
      ponto.setAttribute("aria-selected", "false");

      ponto.addEventListener("click", () => {
        mostrarSlide(indice);
        reiniciarCarrossel();
      });

      PONTOS_CARROSSEL.appendChild(ponto);
    });
  }

  function atualizarCarrosselComSessao() {
    itensCarrossel = obterSlidesCarrossel();
    criarPontosCarrossel();
    mostrarSlide(0);
  }

  function proximoSlide() {
    mostrarSlide(indiceCarrossel + 1);
  }

  function slideAnterior() {
    mostrarSlide(indiceCarrossel - 1);
  }

  BOTAO_PROXIMO.addEventListener("click", () => {
    proximoSlide();
    reiniciarCarrossel();
  });

  BOTAO_ANTERIOR.addEventListener("click", () => {
    slideAnterior();
    reiniciarCarrossel();
  });

  BOTAO_IMAGEM_CARROSSEL.addEventListener("click", () => {
    const slideAtual = itensCarrossel[indiceCarrossel];
    if (!slideAtual) {
      return;
    }
    const item = itensSessao.find((itemEncontrado) => itemEncontrado.id === slideAtual.itemId);
    mostrarDetalhesItem(item);
  });

  function iniciarCarrossel() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (intervaloCarrossel) {
      return;
    }

    intervaloCarrossel = setInterval(() => {
      if (!document.hidden) {
        proximoSlide();
      }
    }, 5000);
  }

  function pausarCarrossel() {
    clearInterval(intervaloCarrossel);
    intervaloCarrossel = null;
  }

  function reiniciarCarrossel() {
    pausarCarrossel();
    iniciarCarrossel();
  }

  const AREA_CARROSSEL = document.querySelector(".carousel-card");
  AREA_CARROSSEL.addEventListener("mouseenter", pausarCarrossel);
  AREA_CARROSSEL.addEventListener("mouseleave", iniciarCarrossel);
  AREA_CARROSSEL.addEventListener("focusin", pausarCarrossel);
  AREA_CARROSSEL.addEventListener("focusout", (evento) => {
    if (!AREA_CARROSSEL.contains(evento.relatedTarget)) {
      iniciarCarrossel();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pausarCarrossel();
    } else {
      iniciarCarrossel();
    }
  });

  criarPontosCarrossel();
  mostrarSlide(0);
  iniciarCarrossel();

  /* ========================================
     15. PRÉ-VISUALIZAÇÃO DA FOTO
  ======================================== */

  function definirErroFoto(mensagem) {
    if (!mensagem) {
      ERRO_FOTO.textContent = "";
      ERRO_FOTO.hidden = true;
      return;
    }

    ERRO_FOTO.textContent = mensagem;
    ERRO_FOTO.hidden = false;
  }

  CAMPO_FOTO.addEventListener("change", () => {
    definirErroFoto("");

    const arquivo = CAMPO_FOTO.files[0];
    if (!arquivo) {
      return;
    }

    if (!arquivo.type.startsWith("image/")) {
      definirErroFoto("Selecione um arquivo de imagem válido (PNG, JPG, WEBP).");
      CAMPO_FOTO.value = "";
      return;
    }

    const TAMANHO_MAXIMO = 5 * 1024 * 1024;
    if (arquivo.size > TAMANHO_MAXIMO) {
      definirErroFoto("A imagem deve ter no máximo 5 MB.");
      CAMPO_FOTO.value = "";
      return;
    }

    const leitor = new FileReader();

    leitor.onload = (evento) => {
      FOTO_PREVIA.src = evento.target.result;
      FOTO_PREVIA.hidden = false;
      ESPACO_FOTO.hidden = true;
    };

    leitor.onerror = () => {
      definirErroFoto("Não foi possível carregar a imagem. Tente novamente.");
      CAMPO_FOTO.value = "";
    };

    leitor.readAsDataURL(arquivo);
  });

  /* ========================================
     16. FORMULÁRIO DE PUBLICAÇÃO (VAI PARA PENDENTE)
  ======================================== */

  function formatarDataHoje() {
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, "0");
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const ano = hoje.getFullYear();
    return `${dia}/${mes}/${ano}`;
  }

  function registrarItemNaSessao() {
    const nome = document.getElementById("nomeItem").value.trim();
    const local = document.getElementById("localItem").value.trim();
    const detalhes = document.getElementById("detalhesItem").value.trim();
    const categoria = document.getElementById("categoriaItem").value;

    if (!nome || !local || !categoria) {
      return;
    }

    const imagemItem =
      !FOTO_PREVIA.hidden && FOTO_PREVIA.src
        ? FOTO_PREVIA.src
        : ITENS_INICIAIS[0].imagem;

    const novoItem = {
      id: proximoIdItem++,
      nome,
      categoria,
      local,
      data: formatarDataHoje(),
      status: "pendente",
      descricao: detalhes || "Item registrado para análise e entrega na CAE.",
      imagem: imagemItem
    };

    itensSessao = [novoItem, ...itensSessao];
    sincronizarTodasAsTelas();
  }

  FORMULARIO_PUBLICACAO.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!FORMULARIO_PUBLICACAO.checkValidity()) {
      FORMULARIO_PUBLICACAO.reportValidity();
      return;
    }

    registrarItemNaSessao();
    abrirModal();
  });

  function abrirModal() {
    MODAL_CONFIRMACAO.hidden = false;
    BOTAO_OK_MODAL.focus();
  }

  function fecharModal() {
    MODAL_CONFIRMACAO.hidden = true;
    limparFormulario();
    navegar("inicio");
    BOTAO_ABRIR_MENU.focus();
  }

  BOTAO_OK_MODAL.addEventListener("click", fecharModal);

  MODAL_CONFIRMACAO.addEventListener("click", (evento) => {
    if (evento.target === MODAL_CONFIRMACAO) {
      fecharModal();
    }
  });

  BOTAO_CANCELAR_PUBLICACAO.addEventListener("click", () => {
    limparFormulario();
    navegar("inicio");
  });

  function limparFormulario() {
    FORMULARIO_PUBLICACAO.reset();
    CAMPO_FOTO.value = "";
    FOTO_PREVIA.src = "";
    FOTO_PREVIA.hidden = true;
    ESPACO_FOTO.hidden = false;
    definirErroFoto("");
  }

  /* ========================================
     17. FINALIZAÇÃO
  ======================================== */

  fecharMenu();
});