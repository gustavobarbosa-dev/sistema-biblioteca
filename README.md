# Sistema de Biblioteca - POO

Sistema de gerenciamento de biblioteca desenvolvido em TypeScript aplicando os conceitos de Programação Orientada a Objetos.

## 🎯 Funcionalidades

- **Cadastro de Livros**: Adicionar, listar, atualizar e remover livros
- **Cadastro de Membros**: Adicionar, listar, atualizar e remover membros
- **Gerenciamento de Empréstimos**: Realizar empréstimos, devoluções e consultar histórico
- **Persistência de Dados**: Armazenamento em arquivos JSON
- **Interface CLI**: Menu interativo para operações

## 🏗️ Estrutura do Projeto
biblioteca/
├── src/
│   ├── entities/
│   │   ├── Pessoa.ts
│   │   ├── Membro.ts
│   │   ├── Livro.ts
│   │   └── Emprestimo.ts
│   ├── services/
│   │   ├── GerenciadorLivros.ts
│   │   ├── GerenciadorMembros.ts
│   │   └── GerenciadorEmprestimos.ts
│   ├── data/
│   │   ├── livros.json
│   │   ├── membros.json
│   │   └── emprestimos.json
│   ├── tests/
│   │   ├── livros.test.ts
│   │   ├── membros.test.ts
│   │   └── emprestimos.test.ts
│   └── app.ts
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
