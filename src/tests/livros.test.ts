import { Livro } from '../entities/Livro';
import { GerenciadorLivros } from '../services/GerenciadorLivros';

// Mock do filesystem
jest.mock('fs');
jest.mock('path');

describe('GerenciadorLivros', () => {
    let gerenciador: GerenciadorLivros;

    beforeEach(() => {
        // Criar nova instância para cada teste (limpa os dados)
        gerenciador = new GerenciadorLivros();
        // Limpar o array de livros manualmente
        (gerenciador as any).livros = [];
    });

    test('deve adicionar um livro corretamente', () => {
        const livro = new Livro('1234567890', 'Dom Casmurro', 'Machado de Assis', 1899);

        gerenciador.adicionar(livro);
        const livros = gerenciador.listar();

        expect(livros).toHaveLength(1);
        expect(livros[0].titulo).toBe('Dom Casmurro');
    });

    test('não deve permitir adicionar livro com ISBN duplicado', () => {
        const livro1 = new Livro('1234567890', 'Livro 1', 'Autor 1', 2000);
        const livro2 = new Livro('1234567890', 'Livro 2', 'Autor 2', 2001);

        gerenciador.adicionar(livro1);

        expect(() => {
            gerenciador.adicionar(livro2);
        }).toThrow('Já existe um livro com este ISBN');
    });

    test('deve buscar livro por ISBN', () => {
        const livro = new Livro('1234567890', 'Dom Casmurro', 'Machado de Assis', 1899);
        gerenciador.adicionar(livro);

        const encontrado = gerenciador.buscarPorIsbn('1234567890');

        expect(encontrado).toBeDefined();
        expect(encontrado?.titulo).toBe('Dom Casmurro');
    });

    test('deve atualizar livro corretamente', () => {
        const livro = new Livro('1234567890', 'Dom Casmurro', 'Machado de Assis', 1899);
        gerenciador.adicionar(livro);

        gerenciador.atualizar('1234567890', { titulo: 'Dom Casmurro - Edição Especial' });
        const atualizado = gerenciador.buscarPorIsbn('1234567890');

        expect(atualizado?.titulo).toBe('Dom Casmurro - Edição Especial');
    });

    test('deve remover livro corretamente', () => {
        const livro = new Livro('1234567890', 'Dom Casmurro', 'Machado de Assis', 1899);
        gerenciador.adicionar(livro);

        gerenciador.remover('1234567890');
        const livros = gerenciador.listar();

        expect(livros).toHaveLength(0);
    });
});
