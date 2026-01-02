import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Estados } from '../../../domain/entities/estados.entity';
import { EstadosRepository } from '../../../domain/repositories/estados.repository';

@Injectable()
export class PrismaEstadosRepository implements EstadosRepository {

    constructor(private readonly prisma: PrismaService) { }

    async create(entity: Estados): Promise<Estados> {
        const created = await this.prisma.estados.create({
            data: {
                estado_id: entity.estado_id,
                nombre: entity.nombre,
                descripcion: entity.descripcion,
                tipo: entity.tipo,
            },
        });
        return Estados.create(created);
    }

    async findAll(): Promise<Estados[]> {
        const records = await this.prisma.estados.findMany();
        return records.map(record => Estados.create(record));
    }

    async findById(id: string): Promise<Estados | null> {
        const record = await this.prisma.estados.findUnique({
            where: { estado_id: id },
        });
        if (!record) return null;
        return Estados.create(record);
    }

    async update(id: string, entity: Partial<Estados>): Promise<Estados> {
        const updated = await this.prisma.estados.update({
            where: { estado_id: id },
            data: {
                nombre: entity.nombre,
                descripcion: entity.descripcion,
                tipo: entity.tipo,
            },
        });
        return Estados.create(updated);
    }

    async delete(id: string): Promise<void> {
        await this.prisma.estados.delete({
            where: { estado_id: id },
        });
    }
}
