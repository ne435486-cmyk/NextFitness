/* ==========================================
   NEXT FITNESS
   login.js
========================================== */

const Login = {

    iniciar() {

        this.btnLogin = document.getElementById("btn-login");
        this.btnLogout = document.getElementById("btn-logout");
        this.inputNome = document.getElementById("login-name");
        this.inputSenha = document.getElementById("login-password");

        if (this.btnLogin) {
            this.btnLogin.addEventListener("click", () => {
                this.entrar();
            });
        }

        if (this.btnLogout) {
            this.btnLogout.addEventListener("click", () => {
                this.sair();
            });
        }

        if (this.inputSenha) {
            this.inputSenha.addEventListener("keypress", (evento) => {
                if (evento.key === "Enter") {
                    this.entrar();
                }
            });
        }
    },

    entrar() {

        const nome = this.inputNome.value.trim();
        const senha = this.inputSenha.value.trim();

        if (nome === "" || senha === "") {
            alert("Digite seu nome e sua senha.");
            return;
        }

        const usuario = {
            id: Date.now(),
            nome: nome,
            senha: senha,
            foto: "",
            criadoEm: new Date().toLocaleDateString("pt-BR")
        };

        Storage.salvarUsuario(usuario);

        App.usuarioAtual = usuario;
        App.verificarLogin();
        App.atualizarNomeSidebar();

        alert(`Bem-vindo ao Next Fitness, ${nome}!`);
    },

    sair() {

        const confirmar = confirm("Deseja realmente sair?");

        if (!confirmar) {
            return;
        }

        Storage.removerUsuario();

        App.usuarioAtual = null;
        App.verificarLogin();
    }
};