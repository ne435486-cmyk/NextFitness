/* ==========================================
   NEXT FITNESS
   utils.js
========================================== */

const Utils = {

    /* =============================
       DATA
    ============================== */

    dataAtual() {

        return new Date();

    },

    dataBR(data = new Date()) {

        return data.toLocaleDateString("pt-BR");

    },

    horaAtual() {

        return new Date().toLocaleTimeString("pt-BR", {

            hour: "2-digit",
            minute: "2-digit"

        });

    },

    /* =============================
       NÚMEROS
    ============================== */

    arredondar(numero, casas = 2) {

        return Number(numero).toFixed(casas);

    },

    limitar(valor, minimo, maximo) {

        return Math.min(Math.max(valor, minimo), maximo);

    },

    /* =============================
       IDs
    ============================== */

    gerarID() {

        return Date.now() + "_" + Math.floor(Math.random() * 100000);

    },

    /* =============================
       TEXTO
    ============================== */

    capitalizar(texto) {

        if (!texto) return "";

        return texto.charAt(0).toUpperCase() + texto.slice(1);

    },

    /* =============================
       ALERTAS
    ============================== */

    sucesso(mensagem) {

        alert("✅ " + mensagem);

    },

    erro(mensagem) {

        alert("❌ " + mensagem);

    },

    aviso(mensagem) {

        alert("⚠️ " + mensagem);

    },

    /* =============================
       PORCENTAGEM
    ============================== */

    porcentagem(valor, total) {

        if (total <= 0) return 0;

        return (valor / total) * 100;

    },

    /* =============================
       CONVERSÕES
    ============================== */

    kgParaLibras(kg) {

        return kg * 2.20462;

    },

    librasParaKg(lb) {

        return lb / 2.20462;

    },

    /* =============================
       ÁGUA
    ============================== */

    mlParaLitros(ml) {

        return ml / 1000;

    },

    litrosParaMl(litros) {

        return litros * 1000;

    },

    /* =============================
       LOCAL STORAGE
    ============================== */

    existe(chave) {

        return localStorage.getItem(chave) !== null;

    },

    /* =============================
       CORES
    ============================== */

    corIMC(imc) {

        if (imc < 18.5) return "#4dabf7";

        if (imc < 25) return "#00ff88";

        if (imc < 30) return "#ffd43b";

        return "#ff4d4d";

    },

    /* =============================
       IMC
    ============================== */

    classificacaoIMC(imc) {

        if (imc < 18.5) return "Abaixo do peso";

        if (imc < 25) return "Peso ideal";

        if (imc < 30) return "Sobrepeso";

        if (imc < 35) return "Obesidade Grau I";

        if (imc < 40) return "Obesidade Grau II";

        return "Obesidade Grau III";

    },

    /* =============================
       RANDOM
    ============================== */

    aleatorio(min, max) {

        return Math.floor(Math.random() * (max - min + 1)) + min;

    }

};