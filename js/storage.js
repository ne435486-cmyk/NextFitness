/* ==========================================
   NEXT FITNESS
   storage.js
========================================== */

const Storage = {

    PREFIXO: "nextfitness_",


    /* =============================
       MÉTODOS GENÉRICOS
    ==============================*/

    salvar(chave, valor){

        localStorage.setItem(
            this.PREFIXO + chave,
            JSON.stringify(valor)
        );

    },


    carregar(chave){

        const dados = localStorage.getItem(
            this.PREFIXO + chave
        );

        if(!dados){

            return null;

        }

        return JSON.parse(dados);

    },


    remover(chave){

        localStorage.removeItem(
            this.PREFIXO + chave
        );

    },


    limparTudo(){

        Object.keys(localStorage).forEach(chave=>{

            if(chave.startsWith(this.PREFIXO)){

                localStorage.removeItem(chave);

            }

        });

    },


    /* =============================
          USUÁRIO
    ==============================*/

    salvarUsuario(usuario){

        this.salvar("usuarioAtual",usuario);

    },


    carregarUsuario(){

        return this.carregar("usuarioAtual");

    },


    removerUsuario(){

        this.remover("usuarioAtual");

    },


    /* =============================
          PERFIL
    ==============================*/

    salvarPerfil(perfil){

        this.salvar("perfil",perfil);

    },


    carregarPerfil(){

        return this.carregar("perfil");

    },


    /* =============================
          TREINOS
    ==============================*/

    salvarTreinos(lista){

        this.salvar("treinos",lista);

    },


    carregarTreinos(){

        return this.carregar("treinos") || [];

    },


    /* =============================
          TREINO DE HOJE
    ==============================*/

    salvarTreinoHoje(lista){

        this.salvar("treinoHoje",lista);

    },


    carregarTreinoHoje(){

        return this.carregar("treinoHoje") || [];

    },


    /* =============================
          DIÁRIO
    ==============================*/

    salvarDiario(lista){

        this.salvar("diario",lista);

    },


    carregarDiario(){

        return this.carregar("diario") || [];

    },


    /* =============================
          ÁGUA
    ==============================*/

    salvarAgua(info){

        this.salvar("agua",info);

    },


    carregarAgua(){

        return this.carregar("agua");

    },


    /* =============================
          CALCULADORA
    ==============================*/

    salvarCalculos(calculos){

        this.salvar("calculos",calculos);

    },


    carregarCalculos(){

        return this.carregar("calculos");

    },


    /* =============================
          DIETA
    ==============================*/

    salvarDieta(dieta){

        this.salvar("dieta",dieta);

    },


    carregarDieta(){

        return this.carregar("dieta");

    },


    /* =============================
          CONFIGURAÇÕES
    ==============================*/

    salvarConfiguracoes(config){

        this.salvar("configuracoes",config);

    },


    carregarConfiguracoes(){

        return this.carregar("configuracoes");

    },


    /* =============================
          CONQUISTAS
    ==============================*/

    salvarConquistas(lista){

        this.salvar("conquistas",lista);

    },


    carregarConquistas(){

        return this.carregar("conquistas") || [];

    },


    /* =============================
          ESTATÍSTICAS
    ==============================*/

    salvarEstatisticas(stats){

        this.salvar("estatisticas",stats);

    },


    carregarEstatisticas(){

        return this.carregar("estatisticas");

    },


    /* =============================
          BACKUP
    ==============================*/

    exportarBackup(){

        const backup={};

        Object.keys(localStorage).forEach(chave=>{

            if(chave.startsWith(this.PREFIXO)){

                backup[chave]=localStorage.getItem(chave);

            }

        });

        return backup;

    },


    importarBackup(backup){

        Object.keys(backup).forEach(chave=>{

            localStorage.setItem(

                chave,

                backup[chave]

            );

        });

    }

};