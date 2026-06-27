/* ==========================================
   NEXT FITNESS
   dashboard.js v1.1.0
========================================== */

const Dashboard = {
  iniciar() {
    this.elementos();
    this.atualizar();
    this.configurarEventos();
  },

  elementos() {
    this.saudacao = document.getElementById("dashboard-saudacao");

    this.diasTreinados = document.getElementById("dash-dias-treinados");
    this.sequencia = document.getElementById("dash-sequencia");
    this.aguaCard = document.getElementById("dash-agua");
    this.imcCard = document.getElementById("dash-imc");

    this.waterLevel = document.getElementById("water-level");
    this.waterText = document.getElementById("water-text");
    this.waterGoalText = document.getElementById("water-goal-text");
    this.waterInput = document.getElementById("water-input");
    this.btnAddWater = document.getElementById("btn-add-water");
    this.btnResetWater = document.getElementById("btn-reset-water");
    this.waterMessage = document.getElementById("water-message");

    this.calendar = document.getElementById("dashboard-calendar");
    this.coachMessage = document.getElementById("coach-message");
    this.objTreino = document.getElementById("obj-treino");
this.objAgua = document.getElementById("obj-agua");
this.objDiario = document.getElementById("obj-diario");
this.objDieta = document.getElementById("obj-dieta");
this.objetivoBarra = document.getElementById("objetivo-barra");
this.objetivoTexto = document.getElementById("objetivo-texto");
    this.btnTreinarAgora = document.getElementById("btn-treinar-agora");
  },

  configurarEventos() {
    if (this.btnAddWater) {
      this.btnAddWater.addEventListener("click", () => this.adicionarAgua());
      if (this.btnTreinarAgora) {
  this.btnTreinarAgora.addEventListener("click", () => {
    const botaoTreinarHoje = document.querySelector('[data-page="treinar-hoje"]');

    if (botaoTreinarHoje) {
      botaoTreinarHoje.click();
    }
  });
}
    }

    if (this.btnResetWater) {
      this.btnResetWater.addEventListener("click", () => this.zerarAgua());
    }
  },

  atualizar() {
    
  this.usuario = Storage.carregarUsuario();
  this.perfil = Storage.carregarPerfil();
  this.diario = Storage.carregarDiario();
  this.calculos = Storage.carregarCalculos();
  this.agua = Storage.carregarAgua() || {
    data: Utils.dataBR(),
    consumidoMl: 0,
    metaMl: 0
  };

  this.verificarDiaAgua();
  this.renderizarSaudacao();
  this.renderizarCards();
  this.renderizarAgua();
  this.renderizarCalendario();
  this.renderizarCoach();
  this.renderizarObjetivos();
},
  renderizarSaudacao() {
    if (!this.saudacao) return;

    const hora = new Date().getHours();
    let texto = "Bem-vindo";

    if (hora < 12) texto = "Bom dia";
    else if (hora < 18) texto = "Boa tarde";
    else texto = "Boa noite";

    const nome =
      this.perfil?.nome ||
      this.usuario?.nome ||
      "Atleta";

    this.saudacao.textContent = `${texto}, ${nome} 👋`;
  },

  renderizarCards() {
    const totalTreinos = this.diario.filter(item => item.treinou).length;
    const sequenciaAtual = this.calcularSequencia();
    const progressoAgua = this.calcularProgressoAgua();

    if (this.diasTreinados) this.diasTreinados.textContent = totalTreinos;
    if (this.sequencia) this.sequencia.textContent = sequenciaAtual;
    if (this.aguaCard) this.aguaCard.textContent = `${progressoAgua}%`;
    if (this.imcCard) this.imcCard.textContent = this.calculos?.imc || "--";
  },

  verificarDiaAgua() {
    const hoje = Utils.dataBR();

    if (this.agua.data !== hoje) {
      this.agua = {
        data: hoje,
        consumidoMl: 0,
        metaMl: this.calculos?.aguaMl || this.agua.metaMl || 0
      };

      Storage.salvarAgua(this.agua);
    }

    if ((!this.agua.metaMl || this.agua.metaMl === 0) && this.calculos?.aguaMl) {
      this.agua.metaMl = this.calculos.aguaMl;
      Storage.salvarAgua(this.agua);
    }
  },

  calcularProgressoAgua() {
    if (!this.agua.metaMl || this.agua.metaMl <= 0) return 0;

    const progresso = (this.agua.consumidoMl / this.agua.metaMl) * 100;

    return Math.min(Math.round(progresso), 100);
  },

  renderizarAgua() {
    const progresso = this.calcularProgressoAgua();

    if (this.waterLevel) {
      this.waterLevel.style.height = `${progresso}%`;
    }

    if (this.waterText) {
      this.waterText.textContent = `${this.agua.consumidoMl || 0} ml`;
    }

    if (this.waterGoalText) {
      if (!this.agua.metaMl || this.agua.metaMl === 0) {
        this.waterGoalText.textContent =
          "Meta: faça o cálculo fitness para gerar sua meta.";
      } else {
        this.waterGoalText.textContent =
          `Meta: ${this.agua.consumidoMl} ml / ${this.agua.metaMl} ml`;
      }
    }

    if (this.waterMessage) {
      if (!this.agua.metaMl || this.agua.metaMl === 0) {
        this.waterMessage.textContent = "";
      } else if (this.agua.consumidoMl >= this.agua.metaMl) {
        this.waterMessage.textContent =
          "🎉 Parabéns! Você completou sua meta de água hoje!";
      } else {
        const falta = this.agua.metaMl - this.agua.consumidoMl;
        this.waterMessage.textContent =
          `Faltam ${falta} ml para bater sua meta.`;
      }
    }
  },

  adicionarAgua() {
    const quantidade = Number(this.waterInput.value);

    if (!quantidade || quantidade <= 0) {
      Utils.aviso("Digite a quantidade em ml. Ex: 400");
      return;
    }

    if (!this.agua.metaMl || this.agua.metaMl === 0) {
      Utils.aviso("Faça primeiro o cálculo fitness para gerar sua meta de água.");
      return;
    }

    this.agua.consumidoMl += quantidade;

    if (this.agua.consumidoMl > this.agua.metaMl) {
      this.agua.consumidoMl = this.agua.metaMl;
    }

    Storage.salvarAgua(this.agua);

    this.waterInput.value = "";
    this.atualizar();
  },

  zerarAgua() {
    this.agua.consumidoMl = 0;
    Storage.salvarAgua(this.agua);
    this.atualizar();
  },

  renderizarCalendario() {
    if (!this.calendar) return;

    this.calendar.innerHTML = "";

    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = hoje.getMonth();
    const ultimoDia = new Date(ano, mes + 1, 0).getDate();

    for (let dia = 1; dia <= ultimoDia; dia++) {
      const data = new Date(ano, mes, dia);
      const dataBR = Utils.dataBR(data);

      const registro = this.diario.find(item => item.data === dataBR);

      const div = document.createElement("div");
      div.className = "calendar-day";
      div.textContent = dia;
      div.title = dataBR;

      if (dia === hoje.getDate()) {
        div.classList.add("today");
      }

      if (registro) {
        if (registro.treinou) div.classList.add("train");
        else div.classList.add("fail");
      }

      this.calendar.appendChild(div);
    }
  },

  calcularSequencia() {
    const registros = [...this.diario].reverse();

    let sequencia = 0;

    for (const item of registros) {
      if (item.treinou) sequencia++;
      else break;
    }

    return sequencia;
  },



  renderizarCoach() {
  if (!this.coachMessage) return;

  const hoje = Utils.dataBR();
  const registroHoje = this.diario.find(item => item.data === hoje);

  const progressoAgua = this.calcularProgressoAgua();
  const sequencia = this.calcularSequencia();

  const nome =
    this.perfil?.nome ||
    this.usuario?.nome ||
    "atleta";

  if (!this.calculos) {
    this.coachMessage.textContent =
      `${nome}, faça seu cálculo fitness para o Next Fitness gerar metas de água, IMC e recomendações personalizadas.`;
    return;
  }

  if (!registroHoje) {
    this.coachMessage.textContent =
      `${nome}, hoje você ainda não registrou seu treino ou diário. Comece marcando sua rotina para acompanhar sua evolução.`;
    return;
  }

  if (registroHoje.treinou && progressoAgua === 100) {
    this.coachMessage.textContent =
      `Excelente, ${nome}! Você treinou e completou sua meta de água hoje. Esse é o tipo de constância que gera resultado.`;
    return;
  }

  if (registroHoje.treinou && progressoAgua < 100) {
    const falta = this.agua.metaMl - this.agua.consumidoMl;

    this.coachMessage.textContent =
      `Bom treino, ${nome}! Agora falta beber ${falta} ml de água para completar sua meta de hoje.`;
    return;
  }

  if (!registroHoje.treinou && progressoAgua === 100) {
    this.coachMessage.textContent =
      `${nome}, sua água está em dia. Agora tente registrar um treino ou uma atividade para manter sua sequência.`;
    return;
  }

  if (sequencia >= 7) {
    this.coachMessage.textContent =
      `Você está com ${sequencia} dias de sequência, ${nome}. Continue protegendo esse ritmo.`;
    return;
  }

  this.coachMessage.textContent =
    `${nome}, mantenha o foco hoje: registre seu treino, acompanhe sua água e atualize seu diário.`;
},

renderizarObjetivos() {
  const hoje = Utils.dataBR();

  const registroHoje = this.diario.find(item => item.data === hoje);

  const treinou = registroHoje?.treinou === true;
  const diarioRegistrado = !!registroHoje;
  const dietaOk = registroHoje ? registroHoje.saiuDieta === false : false;
  const aguaOk = this.calcularProgressoAgua() === 100;

  const objetivos = [
    { elemento: this.objTreino, ok: treinou, texto: "Treinar hoje" },
    { elemento: this.objAgua, ok: aguaOk, texto: "Bater meta de água" },
    { elemento: this.objDiario, ok: diarioRegistrado, texto: "Registrar diário" },
    { elemento: this.objDieta, ok: dietaOk, texto: "Seguir dieta" }
  ];

  let concluidos = 0;

  objetivos.forEach(obj => {
    if (!obj.elemento) return;

    if (obj.ok) {
      obj.elemento.textContent = `✅ ${obj.texto}`;
      obj.elemento.classList.add("concluido");
      concluidos++;
    } else {
      obj.elemento.textContent = `⬜ ${obj.texto}`;
      obj.elemento.classList.remove("concluido");
    }
  });

  const progresso = Math.round((concluidos / objetivos.length) * 100);

  if (this.objetivoBarra) {
    this.objetivoBarra.style.width = `${progresso}%`;
  }

  if (this.objetivoTexto) {
    this.objetivoTexto.textContent = `${progresso}% concluído`;
  }
}

};