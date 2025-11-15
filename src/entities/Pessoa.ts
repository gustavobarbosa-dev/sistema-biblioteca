export abstract class Pessoa {
    private _id: number;
    private _nome: string;
    private _endereco: string;
    private _telefone: string;

    constructor(id: number, nome: string, endereco: string, telefone: string) {
        this._id = id;
        this._nome = nome;
        this._endereco = endereco;
        this._telefone = telefone;
    }

    // Getters
    public get id(): number {
        return this._id;
    }

    public get nome(): string {
        return this._nome;
    }

    public get endereco(): string {
        return this._endereco;
    }

    public get telefone(): string {
        return this._telefone;
    }

    // Setters com validação
    public set nome(nome: string) {
        if (nome.length < 2) {
            throw new Error("Nome deve ter pelo menos 2 caracteres");
        }
        this._nome = nome;
    }

    public set endereco(endereco: string) {
        if (endereco.length < 5) {
            throw new Error("Endereço deve ter pelo menos 5 caracteres");
        }
        this._endereco = endereco;
    }

    public set telefone(telefone: string) {
        if (telefone.length < 8) {
            throw new Error("Telefone deve ter pelo menos 8 caracteres");
        }
        this._telefone = telefone;
    }

    // Método abstrato para demonstrar polimorfismo
    public abstract toString(): string;
}
