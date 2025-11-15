import { Membro } from './Membro';
import { Livro } from './Livro';

export class Emprestimo {
    private _id: number;
    private _membro: Membro;
    private _livro: Livro;
    private _dataEmprestimo: Date;
    private _dataDevolucao: Date | null;
    private _devolvido: boolean;

    constructor(id: number, membro: Membro, livro: Livro) {
        if (!livro.disponivel) {
            throw new Error("Livro não está disponível para empréstimo");
        }
        if (!membro.ativo) {
            throw new Error("Membro não está ativo");
        }

        this._id = id;
        this._membro = membro;
        this._livro = livro;
        this._dataEmprestimo = new Date();
        this._dataDevolucao = null;
        this._devolvido = false;

        // Marcar livro como emprestado
        livro.emprestar();
    }

    // Getters
    public get id(): number {
        return this._id;
    }

    public get membro(): Membro {
        return this._membro;
    }

    public get livro(): Livro {
        return this._livro;
    }

    public get dataEmprestimo(): Date {
        return this._dataEmprestimo;
    }

    public get dataDevolucao(): Date | null {
        return this._dataDevolucao;
    }

    public get devolvido(): boolean {
        return this._devolvido;
    }

    // Métodos de negócio
    public devolver(): void {
        if (this._devolvido) {
            throw new Error("Empréstimo já foi devolvido");
        }

        this._dataDevolucao = new Date();
        this._devolvido = true;
        this._livro.devolver();
    }

    // Calcular dias de atraso (opcional)
    public calcularDiasAtraso(): number {
        if (this._devolvido || !this._dataDevolucao) return 0;

        const hoje = new Date();
        const diffTime = Math.abs(hoje.getTime() - this._dataEmprestimo.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // Considerando prazo de 14 dias
        return Math.max(0, diffDays - 14);
    }

    // Para serialização em JSON
    public toJSON(): any {
        return {
            id: this._id,
            membroId: this._membro.id,
            livroIsbn: this._livro.isbn,
            dataEmprestimo: this._dataEmprestimo.toISOString(),
            dataDevolucao: this._dataDevolucao ? this._dataDevolucao.toISOString() : null,
            devolvido: this._devolvido
        };
    }
}
