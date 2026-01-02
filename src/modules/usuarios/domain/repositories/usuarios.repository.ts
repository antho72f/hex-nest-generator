import { Usuarios } from "../entities/usuarios.entity";

export abstract class UsuariosRepository {
    abstract create(entity: Usuarios): Promise<Usuarios>;
    abstract findAll(): Promise<Usuarios[]>;
    abstract findById(id: string): Promise<Usuarios | null>;
    abstract findByEmail(email: string): Promise<Usuarios | null>;
    abstract update(id: string, entity: Partial<Usuarios>): Promise<Usuarios>;
    abstract delete(id: string): Promise<void>;
}
