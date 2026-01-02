import { Categorias } from "../entities/categorias.entity";

export abstract class CategoriasRepository {
    abstract create(entity: Categorias): Promise<Categorias>;
    abstract findAll(): Promise<Categorias[]>;
    abstract findById(id: string): Promise<Categorias | null>;
    abstract findByNombre(nombre: string): Promise<Categorias | null>;
    abstract update(id: string, entity: Partial<Categorias>): Promise<Categorias>;
    abstract delete(id: string): Promise<void>;
}
