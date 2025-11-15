import { Membro } from '../entities/Membro';
import { Livro } from '../entities/Livro';
import { GerenciadorMembros } from '../services/GerenciadorMembros';
import { GerenciadorLivros } from '../services/GerenciadorLivros';
import { GerenciadorEmprestimos } from '../services/GerenciadorEmprestimos';

// Mock do filesystem
jest.mock('fs');
jest.mock('path');

describe('GerenciadorEmprestimos', () => {
    let gerenciadorMembros: GerenciadorMembros;
    let gerenciadorLivros: GerenciadorLivros;
    let gerenciadorEmprestimos: GerenciadorEmprestimos;

    beforeEach(() => {
        gerenciadorMembros = new GerenciadorMembros();
        gerenciadorLivros = new GerenciadorLivros();
        gerenciadorEmprestimos = new GerenciadorEmprestimos(gerenciadorMembros, gerenciadorLivros);

        // Limpar dados manualmente
        (gerenciadorMembros as any).membros = [];
        (gerenciadorMembros as any).proximoId = 1;
        (gerenciadorLivros as any).livros = [];
        (gerenciadorEmprestimos as any).emprestimos = [];
        (gerenciadorEmprestimos as any).proximoId = 1;
    });

    test('deve realizar empréstimo corretamente', () => {
        const membro = new Membro(1, 'João Silva', 'Rua A, 123', '123456789', 'M001');
        const livro = new Livro('1234567890', 'Dom Casmurro', 'Machado de Assis', 1899);

        gerenciadorMembros.adicionar(membro);
        gerenciadorLivros.adicionar(livro);

        const emprestimo = gerenciadorEmprestimos.realizarEmprestimo(1, '1234567890');

        expect(emprestimo).toBeDefined();
        expect(emprestimo.membro.nome).toBe('João Silva');
        expect(emprestimo.livro.titulo).toBe('Dom Casmurro');
        expect(emprestimo.devolvido).toBe(false);
        expect(livro.disponivel).toBe(false);
    });

    test('não deve permitir empréstimo de livro indisponível', () => {
        const membro1 = new Membro(1, 'João Silva', 'Rua A, 123', '123456789', 'M001');
        const membro2 = new Membro(2, 'Maria Santos', 'Rua B, 456', '987654321', 'M002');
        const livro = new Livro('1234567890', 'Dom Casmurro', 'Machado de Assis', 1899);

        gerenciadorMembros.adicionar(membro1);
        gerenciadorMembros.adicionar(membro2);
        gerenciadorLivros.adicionar(livro);

        // Primeiro empréstimo
        gerenciadorEmprestimos.realizarEmprestimo(1, '1234567890');

        // Tentativa de segundo empréstimo do mesmo livro
        expect(() => {
            gerenciadorEmprestimos.realizarEmprestimo(2, '1234567890');
        }).toThrow('Livro não está disponível para empréstimo');
    });

    test('deve devolver empréstimo corretamente', () => {
        const membro = new Membro(1, 'João Silva', 'Rua A, 123', '123456789', 'M001');
        const livro = new Livro('1234567890', 'Dom Casmurro', 'Machado de Assis', 1899);

        gerenciadorMembros.adicionar(membro);
        gerenciadorLivros.adicionar(livro);

        const emprestimo = gerenciadorEmprestimos.realizarEmprestimo(1, '1234567890');
        gerenciadorEmprestimos.devolverEmprestimo(emprestimo.id);

        expect(emprestimo.devolvido).toBe(true);
        expect(livro.disponivel).toBe(true);
    });

    test('não deve permitir empréstimo para membro inativo', () => {
        const membro = new Membro(1, 'João Silva', 'Rua A, 123', '123456789', 'M001');
        const livro = new Livro('1234567890', 'Dom Casmurro', 'Machado de Assis', 1899);

        membro.desativar(); // Desativar membro
        gerenciadorMembros.adicionar(membro);
        gerenciadorLivros.adicionar(livro);

        expect(() => {
            gerenciadorEmprestimos.realizarEmprestimo(1, '1234567890');
        }).toThrow('Membro não está ativo');
    });
});
