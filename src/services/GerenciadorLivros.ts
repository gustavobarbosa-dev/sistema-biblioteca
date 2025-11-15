import { Livro } from '../entities/Livro';
import * as fs from 'fs';
import * as path from 'path';

export class GerenciadorLivros {
    private livros: Livro[] = [];
    private arquivoLivros: string = path.join(__dirname, '../data/livros.json');

    constructor() {
        this.carregarDeArquivo();
    }

    // CRUD Operations
    public adicionar(livro: Livro): void {
        if (this.buscarPorIsbn(livro.isbn)) {
            throw new Error("Já existe um livro com este ISBN");
        }
        this.livros.push(livro);
        this.salvarEmArquivo();
    }

    public listar(): Livro[] {
        return [...this.livros];
    }

    public listarDisponiveis(): Livro[] {
        return this.livros.filter(livro => livro.disponivel);
    }

    public buscarPorIsbn(isbn: string): Livro | undefined {
        return this.livros.find(livro => livro.isbn === isbn);
    }

    public buscarPorTitulo(titulo: string): Livro[] {
        const termo = titulo.toLowerCase();
        return this.livros.filter(livro =>
            livro.titulo.toLowerCase().includes(termo)
        );
    }

    public atualizar(isbn: string, dadosAtualizados: Partial<Livro>): void {
        const livro = this.buscarPorIsbn(isbn);
        if (!livro) {
            throw new Error("Livro não encontrado");
        }

        if (dadosAtualizados.titulo) livro.titulo = dadosAtualizados.titulo;
        if (dadosAtualizados.autor) livro.autor = dadosAtualizados.autor;
        if (dadosAtualizados.anoPublicacao) livro.anoPublicacao = dadosAtualizados.anoPublicacao;

        this.salvarEmArquivo();
    }

    public remover(isbn: string): void {
        const index = this.livros.findIndex(livro => livro.isbn === isbn);
        if (index === -1) {
            throw new Error("Livro não encontrado");
        }

        const livro = this.livros[index];
        if (!livro.disponivel) {
            throw new Error("Não é possível remover um livro que está emprestado");
        }

        this.livros.splice(index, 1);
        this.salvarEmArquivo();
    }

    // Persistência
    private salvarEmArquivo(): void {
        const dados = this.livros.map(livro => livro.toJSON());
        fs.writeFileSync(this.arquivoLivros, JSON.stringify(dados, null, 2));
    }

    private carregarDeArquivo(): void {
        try {
            if (fs.existsSync(this.arquivoLivros)) {
                const dados = JSON.parse(fs.readFileSync(this.arquivoLivros, 'utf-8'));
                this.livros = dados.map((dado: any) => Livro.fromJSON(dado));
            }
        } catch (error) {
            console.log("Arquivo de livros não encontrado. Iniciando com lista vazia.");
        }
    }
}
