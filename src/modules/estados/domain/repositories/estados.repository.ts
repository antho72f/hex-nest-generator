import { Estados } from "../entities/estados.entity";

export abstract class EstadosRepository {
    abstract create(entity: Estados): Promise<Estados>;
    abstract findAll(): Promise<Estados[]>;
    abstract findById(id: string): Promise<Estados | null>;
    abstract update(id: string, entity: Partial<Estados>): Promise<Estados>;
    abstract delete(id: string): Promise<void>;
}
