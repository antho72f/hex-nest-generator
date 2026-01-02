import { Prestamos } from "../entities/prestamos.entity";

export abstract class PrestamosRepository {
    abstract create(entity: Prestamos): Promise<Prestamos>;
    abstract findAll(): Promise<Prestamos[]>;
    abstract findById(id: string): Promise<Prestamos | null>;
    abstract update(id: string, entity: Partial<Prestamos>): Promise<Prestamos>;
    abstract delete(id: string): Promise<void>;
}
