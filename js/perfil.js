/* ==========================================
   NEXT FITNESS
   perfil.js
========================================== */

const Perfil = {
    iniciar() {
        this.inputFoto = document.getElementById("profile-photo-input");
        this.foto = document.getElementById("profile-photo");
        this.placeholder = document.getElementById("photo-placeholder");
        this.nomeSidebar = document.getElementById("sidebar-user-name");

        this.renderizar();
        this.configurarEventos();
    },

    configurarEventos() {
        if (this.inputFoto) {
            this.inputFoto.addEventListener("change", (evento) => {
                this.salvarFoto(evento);
            });
        }
    },

    carregar() {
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

    salvar(perfil) {
        Storage.salvarPerfil(perfil);

        if (App.usuarioAtual) {
            App.usuarioAtual.perfil = perfil;
            Storage.salvarUsuario(App.usuarioAtual);
        }

        this.renderizar();
    },

    salvarFoto(evento) {
        const arquivo = evento.target.files[0];

        if (!arquivo) return;

        const leitor = new FileReader();

        leitor.onload = (e) => {
            const perfil = this.carregar();
            perfil.foto = e.target.result;

            this.salvar(perfil);
            Utils.sucesso("Foto de perfil atualizada!");
        };

        leitor.readAsDataURL(arquivo);
    },

    renderizar() {
        const perfil = this.carregar();

        if (this.nomeSidebar) {
            this.nomeSidebar.textContent =
                perfil.nome || App.usuarioAtual?.nome || "Usuário";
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

    atualizarDados(dados) {
        const perfil = this.carregar();

        const novoPerfil = {
            ...perfil,
            ...dados,
            atualizadoEm: Utils.dataBR()
        };

        if (dados.peso) {
            novoPerfil.historico = perfil.historico || [];

            novoPerfil.historico.push({
                id: Utils.gerarID(),
                data: Utils.dataBR(),
                peso: Number(dados.peso),
                altura: Number(dados.altura || perfil.altura || 0),
                objetivo: dados.objetivo || perfil.objetivo
            });
        }

        this.salvar(novoPerfil);
    }
};