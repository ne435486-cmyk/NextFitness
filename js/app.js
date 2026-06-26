/* =======================================
   NEXT FITNESS - APP PRINCIPAL
======================================= */

const App = {
    usuarioAtual: null,

    iniciar() {
        this.carregarUsuarioLogado();
        this.configurarMenu();
        this.verificarLogin();
        this.iniciarModulos();
    },

    carregarUsuarioLogado() {
        const usuarioSalvo = localStorage.getItem('nextFitnessUsuarioAtual');
        this.usuarioAtual = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;
    },

    verificarLogin() {
        const loginPage = document.getElementById('login-page');
        const app = document.getElementById('app');

        if (this.usuarioAtual) {
            loginPage.classList.add('hidden');
            app.classList.remove('hidden');

            this.atualizarNomeSidebar();
        } else {
            loginPage.classList.remove('hidden');
            app.classList.add('hidden');
        }
    },

    atualizarNomeSidebar() {
        const nomeSidebar = document.getElementById('sidebar-user-name');

        if (!nomeSidebar || !this.usuarioAtual) return;

        const nome =
            this.usuarioAtual.perfil?.nome ||
            this.usuarioAtual.nome ||
            'Usuário';

        nomeSidebar.textContent = nome;
    },

    configurarMenu() {
        const botoesMenu = document.querySelectorAll('.menu-btn');
        const paginas = document.querySelectorAll('.page');

        botoesMenu.forEach(botao => {
            botao.addEventListener('click', () => {
                const paginaAlvo = botao.dataset.page;

                botoesMenu.forEach(btn => btn.classList.remove('active'));
                paginas.forEach(pagina => pagina.classList.remove('active-page'));

                botao.classList.add('active');

                const pagina = document.getElementById(paginaAlvo);

                if (pagina) {
                    pagina.classList.add('active-page');
                }
            });
        });
    },

    iniciarModulos() {
        if (typeof Login !== 'undefined') Login.iniciar();
        if (typeof Perfil !== 'undefined') Perfil.iniciar();
        if (typeof Dashboard !== 'undefined') Dashboard.iniciar();
        if (typeof Calculadora !== 'undefined') Calculadora.iniciar();
        if (typeof Treino !== 'undefined') Treino.iniciar();
        if (typeof MontarTreino !== 'undefined') MontarTreino.iniciar();
        if (typeof TreinarHoje !== 'undefined') TreinarHoje.iniciar();
        if (typeof Diario !== 'undefined') Diario.iniciar();
        if (typeof Dieta !== 'undefined') Dieta.iniciar();
        if (typeof Receitas !== 'undefined') Receitas.iniciar();
        if (typeof Noticias !== 'undefined') Noticias.iniciar();
        if (typeof Configuracoes !== 'undefined') Configuracoes.iniciar();
    },

    atualizarSistema() {
        this.carregarUsuarioLogado();
        this.verificarLogin();

        if (typeof Dashboard !== 'undefined') Dashboard.atualizar();
        if (typeof Perfil !== 'undefined') Perfil.carregar();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.iniciar();
});