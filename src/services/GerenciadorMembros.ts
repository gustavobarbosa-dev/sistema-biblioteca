import { Membro } from '../entities/Membro';
import * as fs from 'fs';
import * as path from 'path';

export class GerenciadorMembros {
    private membros: Membro[] = [];
    private proximoId: number = 1;
    private arquivoMembros: string = path.join(__dirname, '../data/membros.json');

    constructor() {
        this.carregarDeArquivo();
    }

    // CRUD Operations
    public adicionar(membro: Membro): void {
        if (this.buscarPorMatricula(membro.numeroMatricula)) {
            throw new Error("Já existe um membro com esta matrícula");
        }
        this.membros.push(membro);
        this.salvarEmArquivo();
    }

    public listar(): Membro[] {
        return [...this.membros];
    }

    public listarAtivos(): Membro[] {
        return this.membros.filter(membro => membro.ativo);
    }

    public buscarPorId(id: number): Membro | undefined {
        return this.membros.find(membro => membro.id === id);
    }

    public buscarPorMatricula(matricula: string): Membro | undefined {
        return this.membros.find(membro => membro.numeroMatricula === matricula);
    }

    public buscarPorNome(nome: string): Membro[] {
        const termo = nome.toLowerCase();
        return this.membros.filter(membro =>
            membro.nome.toLowerCase().includes(termo)
        );
    }

    public atualizar(id: number, dadosAtualizados: Partial<Membro>): void {
        const membro = this.buscarPorId(id);
        if (!membro) {
            throw new Error("Membro não encontrado");
        }

        if (dadosAtualizados.nome) membro.nome = dadosAtualizados.nome;
        if (dadosAtualizados.endereco) membro.endereco = dadosAtualizados.endereco;
        if (dadosAtualizados.telefone) membro.telefone = dadosAtualizados.telefone;
        if (dadosAtualizados.numeroMatricula) membro.numeroMatricula = dadosAtualizados.numeroMatricula;

        this.salvarEmArquivo();
    }

    public remover(id: number): void {
        const index = this.membros.findIndex(membro => membro.id === id);
        if (index === -1) {
            throw new Error("Membro não encontrado");
        }

        this.membros.splice(index, 1);
        this.salvarEmArquivo();
    }

    public gerarNovoId(): number {
        return this.proximoId++;
    }

    // Persistência
    private salvarEmArquivo(): void {
        const dados = this.membros.map(membro => membro.toJSON());
        const dadosComProximoId = {
            proximoId: this.proximoId,
            membros: dados
        };
        fs.writeFileSync(this.arquivoMembros, JSON.stringify(dadosComProximoId, null, 2));
    }

    private carregarDeArquivo(): void {
        try {
            if (fs.existsSync(this.arquivoMembros)) {
                const dados = JSON.parse(fs.readFileSync(this.arquivoMembros, 'utf-8'));
                this.membros = dados.membros.map((dado: any) => Membro.fromJSON(dado));
                this.proximoId = dados.proximoId || this.membros.length + 1;
            }
        } catch (error) {
            console.log("Arquivo de membros não encontrado. Iniciando com lista vazia.");
            this.proximoId = 1;
        }
    }
}
