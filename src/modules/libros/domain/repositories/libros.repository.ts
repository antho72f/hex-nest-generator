import { Libros } from "../entities/libros.entity";

export abstract class LibrosRepository {
    abstract create(entity: Libros): Promise<Libros>;
    abstract findAll(): Promise<Libros[]>;
    abstract findById(id: string): Promise<Libros | null>;
    abstract findByIsbn(isbn: string): Promise<Libros | null>;
    abstract update(id: string, entity: Partial<Libros>): Promise<Libros>;
    abstract delete(id: string): Promise<void>;
}
