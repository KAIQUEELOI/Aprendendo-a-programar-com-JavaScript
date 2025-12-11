//usuario
export default class Usuario {
    constructor(nome, dataNascimento) {
        this.nome = nome;
        this.dataNascimento = dataNascimento;
        this.seguidores = [];
        this.seguindo = [];
        this.publicacoes = [];
    }

    seguirUsuario(usuario) {
        if (!this.seguindo.includes(usuario)) {
            this.seguindo.push(usuario);
            usuario.seguidores.push(this);
        }
    }

    criarPublicacao(texto, midia = null) {
        const novaPublicacao = new Publicacao(this, texto, midia);
        this.publicacoes.push(novaPublicacao);
    }
}

// publicaçao
export class Publicacao {
    constructor(usuario, texto, midia) {
        this.usuario = usuario;
        this.texto = texto;
        this.midia = midia;
        this.curtidas = 0;
        this.comentarios = [];
    }

    curtir() {
        this.curtidas += 1;
    }

    comentar(texto) {
        this.comentarios.push(texto);
    }
}