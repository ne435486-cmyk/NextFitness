/* ==========================================
   NEXT FITNESS
   calculadora.js
========================================== */

const Calculadora = {
  iniciar() {
    this.peso = document.getElementById("calc-peso");
    this.altura = document.getElementById("calc-altura");
    this.idade = document.getElementById("calc-idade");
    this.sexo = document.getElementById("calc-sexo");
    this.atividade = document.getElementById("calc-atividade");
    this.objetivo = document.getElementById("calc-objetivo");
    this.botao = document.getElementById("btn-calcular-fitness");
    this.resultado = document.getElementById("resultado-calculadora");

    if (this.botao) {
      this.botao.addEventListener("click", () => this.calcular());
    }

    this.preencherComPerfil();
  },

  preencherComPerfil() {
    const perfil = Storage.carregarPerfil();

    if (!perfil) return;

    if (this.peso) this.peso.value = perfil.peso || "";
    if (this.altura) this.altura.value = perfil.altura || "";
    if (this.idade) this.idade.value = perfil.idade || "";
    if (this.sexo) this.sexo.value = perfil.sexo || "";
    if (this.objetivo) this.objetivo.value = perfil.objetivo || "";
  },

  calcular() {
    const peso = Number(this.peso.value);
    const alturaCm = Number(this.altura.value);
    const idade = Number(this.idade.value);
    const sexo = this.sexo.value;
    const atividade = Number(this.atividade.value);
    const objetivo = this.objetivo.value;

    if (!peso || !alturaCm || !idade || !sexo || !atividade || !objetivo) {
      Utils.aviso("Preencha todos os campos da calculadora.");
      return;
    }

    const alturaM = alturaCm / 100;
    const imc = peso / (alturaM * alturaM);

    let tmb;

    if (sexo === "masculino") {
      tmb = (10 * peso) + (6.25 * alturaCm) - (5 * idade) + 5;
    } else {
      tmb = (10 * peso) + (6.25 * alturaCm) - (5 * idade) - 161;
    }

    const gastoDiario = tmb * atividade;

    let metaCalorias = gastoDiario;

    if (objetivo === "emagrecer") {
      metaCalorias = gastoDiario - 500;
    }

    if (objetivo === "recomposicao") {
      metaCalorias = gastoDiario - 300;
    }

    if (objetivo === "ganhar") {
      metaCalorias = gastoDiario + 300;
    }

    const gorduraEstimada = this.calcularGordura(imc, idade, sexo);
    const massaGorda = peso * (gorduraEstimada / 100);
    const massaMagra = peso - massaGorda;

    const proteina = objetivo === "ganhar" ? peso * 2.0 : peso * 1.8;
    const aguaMl = Math.round(peso * 35);

    const calculos = {
      data: Utils.dataBR(),
      peso,
      alturaCm,
      idade,
      sexo,
      objetivo,
      imc: Utils.arredondar(imc, 1),
      classificacaoIMC: Utils.classificacaoIMC(imc),
      gorduraEstimada: Utils.arredondar(gorduraEstimada, 1),
      massaMagra: Utils.arredondar(massaMagra, 1),
      tmb: Math.round(tmb),
      gastoDiario: Math.round(gastoDiario),
      metaCalorias: Math.round(metaCalorias),
      proteina: Math.round(proteina),
      aguaMl
    };

    Storage.salvarCalculos(calculos);

    const perfilAtual = Storage.carregarPerfil() || {};

    Storage.salvarPerfil({
      ...perfilAtual,
      peso,
      altura: alturaCm,
      idade,
      sexo,
      objetivo,
      atualizadoEm: Utils.dataBR()
    });

    this.renderizarResultado(calculos);

    if (typeof Dashboard !== "undefined") {
      Dashboard.atualizar();
    }

    Utils.sucesso("Cálculo fitness gerado com sucesso!");
  },

  calcularGordura(imc, idade, sexo) {
    if (sexo === "masculino") {
      return (1.20 * imc) + (0.23 * idade) - 16.2;
    }

    return (1.20 * imc) + (0.23 * idade) - 5.4;
  },

  renderizarResultado(c) {
    this.resultado.innerHTML = `
      <h2>Resultado Fitness</h2>

      <p><strong>Classificação:</strong> ${c.classificacaoIMC}</p>
      <p>Esses dados são estimativas para orientar seu acompanhamento. Avaliações profissionais continuam sendo as mais precisas.</p>

      <div class="result-grid">
        <div class="result-card">
          <span>IMC</span>
          <strong>${c.imc}</strong>
        </div>

        <div class="result-card">
          <span>Gordura estimada</span>
          <strong>${c.gorduraEstimada}%</strong>
        </div>

        <div class="result-card">
          <span>Massa magra</span>
          <strong>${c.massaMagra} kg</strong>
        </div>

        <div class="result-card">
          <span>Metabolismo basal</span>
          <strong>${c.tmb} kcal</strong>
        </div>

        <div class="result-card">
          <span>Gasto diário</span>
          <strong>${c.gastoDiario} kcal</strong>
        </div>

        <div class="result-card">
          <span>Meta calórica</span>
          <strong>${c.metaCalorias} kcal</strong>
        </div>

        <div class="result-card">
          <span>Proteína diária</span>
          <strong>${c.proteina} g</strong>
        </div>

        <div class="result-card">
          <span>Água diária</span>
          <strong>${c.aguaMl} ml</strong>
        </div>
      </div>
    `;
  }
};