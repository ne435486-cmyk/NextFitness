/* ==========================================
   NEXT FITNESS
   perfil.js v1.2.0
========================================== */

const Perfil = {
  iniciar() {
    this.inputFoto = document.getElementById("profile-photo-input");
    this.foto = document.getElementById("profile-photo");
    this.placeholder = document.getElementById("photo-placeholder");
    this.nomeSidebar = document.getElementById("sidebar-user-name");

    this.nome = document.getElementById("perfil-nome");
    this.idade = document.getElementById("perfil-idade");
    this.sexo = document.getElementById("perfil-sexo");
    this.altura = document.getElementById("perfil-altura");
    this.peso = document.getElementById("perfil-peso");
    this.objetivo = document.getElementById("perfil-objetivo");
    this.btnSalvar = document.getElementById("btn-salvar-perfil");

    this.resumo = document.getElementById("perfil-resumo");
    this.historico = document.getElementById("perfil-historico");

    this.configurarEventos();
    this.carregar();
  },

  configurarEventos() {
    if (this.inputFoto) {
      this.inputFoto.addEventListener("change", evento => this.salvarFoto(evento));
    }

    if (this.btnSalvar) {
      this.btnSalvar.addEventListener("click", () => this.salvarDados());
    }
  },

  obterPerfil() {
    return Storage.carregarPerfil() || {
      nome: App.usuarioAtual?.nome || "",
      idade: "",
      sexo: "",
      altura: "",
      peso: "",
      objetivo: "",
      foto: "",
      historico: []
    };
  },

  carregar() {
    const perfil = this.obterPerfil();

    if (this.nome) this.nome.value = perfil.nome || "";
    if (this.idade) this.idade.value = perfil.idade || "";
    if (this.sexo) this.sexo.value = perfil.sexo || "";
    if (this.altura) this.altura.value = perfil.altura || "";
    if (this.peso) this.peso.value = perfil.peso || "";
    if (this.objetivo) this.objetivo.value = perfil.objetivo || "";

    this.renderizarFoto(perfil);
    this.renderizarResumo(perfil);
    this.renderizarHistorico(perfil);
  },

  salvarDados() {
    const perfilAtual = this.obterPerfil();

    const novoPerfil = {
      ...perfilAtual,
      nome: this.nome.value.trim(),
      idade: Number(this.idade.value),
      sexo: this.sexo.value,
      altura: Number(this.altura.value),
      peso: Number(this.peso.value),
      objetivo: this.objetivo.value,
      atualizadoEm: Utils.dataBR()
    };

    if (!novoPerfil.nome || !novoPerfil.idade || !novoPerfil.sexo || !novoPerfil.altura || !novoPerfil.peso || !novoPerfil.objetivo) {
      Utils.aviso("Preencha todos os dados do perfil.");
      return;
    }

    novoPerfil.historico = perfilAtual.historico || [];

    novoPerfil.historico.push({
      id: Utils.gerarID(),
      data: Utils.dataBR(),
      peso: novoPerfil.peso,
      altura: novoPerfil.altura,
      objetivo: novoPerfil.objetivo
    });

    Storage.salvarPerfil(novoPerfil);

    if (App.usuarioAtual) {
      App.usuarioAtual.perfil = novoPerfil;
      Storage.salvarUsuario(App.usuarioAtual);
    }

    this.carregar();

    if (typeof Calculadora !== "undefined") Calculadora.preencherComPerfil();
    if (typeof Dashboard !== "undefined") Dashboard.atualizar();

    Utils.sucesso("Perfil salvo com sucesso!");
  },

  salvarFoto(evento) {
    const arquivo = evento.target.files[0];
    if (!arquivo) return;

    const leitor = new FileReader();

    leitor.onload = e => {
      const perfil = this.obterPerfil();
      perfil.foto = e.target.result;

      Storage.salvarPerfil(perfil);

if (App.usuarioAtual) {
  App.usuarioAtual.perfil = perfil;
  Storage.salvarUsuario(App.usuarioAtual);
}

this.renderizarFoto(perfil);

if (typeof Dashboard !== "undefined") {
  Dashboard.atualizar();
}

Utils.sucesso("Foto atualizada!");
}

    leitor.readAsDataURL(arquivo);
  },

  renderizarFoto(perfil) {
    if (this.nomeSidebar) {
      this.nomeSidebar.textContent = perfil.nome || App.usuarioAtual?.nome || "Usuário";
    }

    if (perfil.foto && this.foto && this.placeholder) {
      this.foto.src = perfil.foto;
      this.foto.style.display = "block";
      this.placeholder.style.display = "none";
    } else if (this.foto && this.placeholder) {
      this.foto.style.display = "none";
      this.placeholder.style.display = "block";
    }
  },

  renderizarResumo(perfil) {
    if (!this.resumo) return;

    if (!perfil.peso) {
      this.resumo.innerHTML = `<p>Nenhum perfil salvo ainda.</p>`;
      return;
    }

    this.resumo.innerHTML = `
      <p><strong>Nome:</strong> ${perfil.nome}</p>
      <p><strong>Idade:</strong> ${perfil.idade} anos</p>
      <p><strong>Sexo:</strong> ${perfil.sexo}</p>
      <p><strong>Altura:</strong> ${perfil.altura} cm</p>
      <p><strong>Peso atual:</strong> ${perfil.peso} kg</p>
      <p><strong>Objetivo:</strong> ${this.formatarObjetivo(perfil.objetivo)}</p>
      <p><strong>Atualizado em:</strong> ${perfil.atualizadoEm || "Não informado"}</p>
    `;
  },

  renderizarHistorico(perfil) {
    if (!this.historico) return;

    const historico = perfil.historico || [];

    if (historico.length === 0) {
      this.historico.innerHTML = `<p class="subtitle">Nenhum histórico registrado ainda.</p>`;
      return;
    }

    this.historico.innerHTML = historico.slice().reverse().map(item => `
      <div class="historico-item">
        <p><strong>${item.data}</strong></p>
        <p>Peso: ${item.peso} kg</p>
        <p>Altura: ${item.altura} cm</p>
        <p>Objetivo: ${this.formatarObjetivo(item.objetivo)}</p>
      </div>
    `).join("");
  },

  formatarObjetivo(objetivo) {
    const objetivos = {
      emagrecer: "Emagrecer",
      recomposicao: "Emagrecer sem perder massa",
      manter: "Manter peso",
      ganhar: "Ganhar massa muscular"
    };

    return objetivos[objetivo] || "Não informado";
  }
};