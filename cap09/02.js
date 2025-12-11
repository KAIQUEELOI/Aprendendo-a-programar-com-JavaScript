class Livro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
        this.disponivel = true;
    }
}

class Usuario {
    constructor(nome) {
        this.nome = nome;
        this.emprestimos = [];
    }
}

class Emprestimo {
    constructor(usuario, livro) {
        this.usuario = usuario;
        this.livro = livro;
        this.dataEmprestimo = new Date();
        this.dataDevolucao = null;
    }

    devolver() {
        this.livro.disponivel = true;
        this.dataDevolucao = new Date();
    }
}

class Biblioteca {
    constructor() {
        this.livros = [];
    }

    adicionarLivro(livro) {
        this.livros.push(livro);
    }

    emprestarLivro(usuario, livro) {
        if (livro.disponivel) {
            livro.disponivel = false;
            const emprestimo = new Emprestimo(usuario, livro);
            usuario.emprestimos.push(emprestimo);
        } else {
            console.log("Livro indisponível");
        }
    }
}