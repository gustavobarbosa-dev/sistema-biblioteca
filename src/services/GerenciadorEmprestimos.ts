import { Emprestimo } from '../entities/Emprestimo';
import { Membro } from '../entities/Membro';
import { Livro } from '../entities/Livro';
import { GerenciadorMembros } from './GerenciadorMembros';
import { GerenciadorLivros } from './GerenciadorLivros';
import * as fs from 'fs';
import * as path from 'path';

export class GerenciadorEmprestimos {
    private emprestimos: Emprestimo[] = [];
    private proximoId: number = 1;
    private arquivoEmprestimos: string = path.join(__dirname, '../data/emprestimos.json');

    constructor(
        private gerenciadorMembros: GerenciadorMembros,
        private gerenciadorLivros: GerenciadorLivros
    ) {
        this.carregarDeArquivo();
    }

    // Operações de Empréstimo
    public realizarEmprestimo(membroId: number, livroIsbn: string): Emprestimo {
        const membro = this.gerenciadorMembros.buscarPorId(membroId);
        if (!membro) {
            throw new Error("Membro não encontrado");
        }

        const livro = this.gerenciadorLivros.buscarPorIsbn(livroIsbn);
        if (!livro) {
            throw new Error("Livro não encontrado");
        }

        const emprestimo = new Emprestimo(this.proximoId++, membro, livro);
        this.emprestimos.push(emprestimo);
        this.salvarEmArquivo();

        return emprestimo;
    }

    public listar(): Emprestimo[] {
        return [...this.emprestimos];
    }

    public listarAtivos(): Emprestimo[] {
        return this.emprestimos.filter(emprestimo => !emprestimo.devolvido);
    }

    public listarPorMembro(membroId: number): Emprestimo[] {
        return this.emprestimos.filter(emprestimo =>
            emprestimo.membro.id === membroId
        );
    }

    public buscarPorId(id: number): Emprestimo | undefined {
        return this.emprestimos.find(emprestimo => emprestimo.id === id);
    }

    public devolverEmprestimo(emprestimoId: number): void {
        const emprestimo = this.buscarPorId(emprestimoId);
        if (!emprestimo) {
            throw new Error("Empréstimo não encontrado");
        }

        emprestimo.devolver();
        this.salvarEmArquivo();
    }

    public getHistoricoMembro(membroId: number): Emprestimo[] {
        return this.emprestimos.filter(emprestimo =>
            emprestimo.membro.id === membroId
        );
    }

    // Persistência
    private salvarEmArquivo(): void {
        const dados = {
            proximoId: this.proximoId,
            emprestimos: this.emprestimos.map(emprestimo => emprestimo.toJSON())
        };
        fs.writeFileSync(this.arquivoEmprestimos, JSON.stringify(dados, null, 2));
    }

    private carregarDeArquivo(): void {
        try {
            if (fs.existsSync(this.arquivoEmprestimos)) {
                const dados = JSON.parse(fs.readFileSync(this.arquivoEmprestimos, 'utf-8'));
                this.proximoId = dados.proximoId || 1;

                // Reconstruir empréstimos a partir dos dados serializados
                this.emprestimos = dados.emprestimos.map((dado: any) => {
                    const membro = this.gerenciadorMembros.buscarPorId(dado.membroId);
                    const livro = this.gerenciadorLivros.buscarPorIsbn(dado.livroIsbn);

                    if (!membro || !livro) {
                        return null;
                    }

                    const emprestimo = new Emprestimo(dado.id, membro, livro);
                    if (dado.devolvido) {
                        emprestimo.devolver();
                    }
                    return emprestimo;
                }).filter((emp: Emprestimo | null) => emp !== null) as Emprestimo[];
            }
        } catch (error) {
            console.log("Arquivo de empréstimos não encontrado. Iniciando com lista vazia.");
            this.proximoId = 1;
        }
    }
}
