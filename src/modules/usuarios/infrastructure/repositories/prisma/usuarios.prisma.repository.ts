import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Usuarios } from '../../../domain/entities/usuarios.entity';
import { UsuariosRepository } from '../../../domain/repositories/usuarios.repository';

@Injectable()
export class PrismaUsuariosRepository implements UsuariosRepository {

    constructor(private readonly prisma: PrismaService) { }

    async create(entity: Usuarios): Promise<Usuarios> {
        const created = await this.prisma.usuarios.create({
            data: {
                usuario_id: entity.usuario_id,
                nombre: entity.nombre,
                apellido: entity.apellido,
                email: entity.email,
                telefono: entity.telefono,
                direccion: entity.direccion,
                estado_id: entity.estado_id,
                fecha_registro: entity.fecha_registro,
                fecha_creacion: entity.fecha_creacion,
            },
        });
        return Usuarios.create(created);
    }

    async findAll(): Promise<Usuarios[]> {
        const records = await this.prisma.usuarios.findMany();
        return records.map(record => Usuarios.create(record));
    }

    async findById(id: string): Promise<Usuarios | null> {
        const record = await this.prisma.usuarios.findUnique({
            where: { usuario_id: id },
        });
        if (!record) return null;
        return Usuarios.create(record);
    }

    async findByEmail(email: string): Promise<Usuarios | null> {
        const record = await this.prisma.usuarios.findUnique({
            where: { email: email },
        });
        if (!record) return null;
        return Usuarios.create(record);
    }

    async update(id: string, entity: Partial<Usuarios>): Promise<Usuarios> {
        const updated = await this.prisma.usuarios.update({
            where: { usuario_id: id },
            data: {
                nombre: entity.nombre,
                apellido: entity.apellido,
                email: entity.email,
                telefono: entity.telefono,
                direccion: entity.direccion,
                estado_id: entity.estado_id,
                fecha_registro: entity.fecha_registro,
                fecha_creacion: entity.fecha_creacion,
            },
        });
        return Usuarios.create(updated);
    }

    async delete(id: string): Promise<void> {
        await this.prisma.usuarios.delete({
            where: { usuario_id: id },
        });
    }
}
