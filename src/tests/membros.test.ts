import { Membro } from '../entities/Membro';
import { GerenciadorMembros } from '../services/GerenciadorMembros';

// Mock do filesystem
jest.mock('fs');
jest.mock('path');

describe('GerenciadorMembros', () => {
    let gerenciador: GerenciadorMembros;

    beforeEach(() => {
        gerenciador = new GerenciadorMembros();
        // Limpar dados manualmente
        (gerenciador as any).membros = [];
        (gerenciador as any).proximoId = 1;
    });

    test('deve adicionar um membro corretamente', () => {
        const membro = new Membro(1, 'João Silva', 'Rua A, 123', '123456789', 'M001');

        gerenciador.adicionar(membro);
        const membros = gerenciador.listar();

        expect(membros).toHaveLength(1);
        expect(membros[0].nome).toBe('João Silva');
        expect(membros[0].ativo).toBe(true);
    });

    test('não deve permitir adicionar membro com matrícula duplicada', () => {
        const membro1 = new Membro(1, 'João Silva', 'Rua A, 123', '123456789', 'M001');
        const membro2 = new Membro(2, 'Maria Santos', 'Rua B, 456', '987654321', 'M001');

        gerenciador.adicionar(membro1);

        expect(() => {
            gerenciador.adicionar(membro2);
        }).toThrow('Já existe um membro com esta matrícula');
    });

    test('deve buscar membro por matrícula', () => {
        const membro = new Membro(1, 'João Silva', 'Rua A, 123', '123456789', 'M001');
        gerenciador.adicionar(membro);

        const encontrado = gerenciador.buscarPorMatricula('M001');

        expect(encontrado).toBeDefined();
        expect(encontrado?.nome).toBe('João Silva');
    });

    test('deve desativar membro corretamente', () => {
        const membro = new Membro(1, 'João Silva', 'Rua A, 123', '123456789', 'M001');
        gerenciador.adicionar(membro);

        membro.desativar();

        expect(membro.ativo).toBe(false);
    });
});
