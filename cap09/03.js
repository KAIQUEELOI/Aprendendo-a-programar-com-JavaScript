class Musica {
    constructor(titulo, artista, duracao, arquivo) {
        this.titulo = titulo;
        this.artista = artista;
        this.duracao = duracao;
        this.arquivo = arquivo;
    }

    reproduzir() {
        console.log(`Tocando ${this.titulo} de ${this.artista}`);
    }

    pausar() {
        console.log(`Pausado: ${this.titulo}`);
    }
}

class Artista {
    constructor(nome, foto) {
        this.nome = nome;
        this.foto = foto;
        this.musicas = [];
    }

    listaDeMusicas() {
        return this.musicas.map(m => m.titulo);
    }

    adicionarMusica(musica) {
        this.musicas.push(musica);
    }

    removerMusica(musica) {
        this.musicas = this.musicas.filter(m => m !== musica);
    }
}

class Playlist {
    constructor(nome) {
        this.nome = nome;
        this.musicas = [];
        this.indexAtual = 0;
    }

    adicionarMusica(musica) {
        this.musicas.push(musica);
    }

    removerMusica(musica) {
        this.musicas = this.musicas.filter(m => m !== musica);
    }

    reproduzir() {
        if (this.musicas.length > 0) this.musicas[this.indexAtual].reproduzir();
    }

    avancarMusica() {
        if (this.indexAtual < this.musicas.length - 1) this.indexAtual++;
        this.reproduzir();
    }

    voltarMusica() {
        if (this.indexAtual > 0) this.indexAtual--;
        this.reproduzir();
    }
}