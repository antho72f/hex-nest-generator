import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Categorias } from '../../../domain/entities/categorias.entity';
import { CategoriasRepository } from '../../../domain/repositories/categorias.repository';

@Injectable()
export class PrismaCategoriasRepository implements CategoriasRepository {

    constructor(private readonly prisma: PrismaService) { }

    async create(entity: Categorias): Promise<Categorias> {
        const created = await this.prisma.categorias.create({
            data: {
                categoria_id: entity.categoria_id,
                nombre: entity.nombre,
                descripcion: entity.descripcion,
                fecha_creacion: entity.fecha_creacion,
            },
        });
        return Categorias.create(created);
    }

    async findAll(): Promise<Categorias[]> {
        const records = await this.prisma.categorias.findMany();
        return records.map(record => Categorias.create(record));
    }

    async findById(id: string): Promise<Categorias | null> {
        const record = await this.prisma.categorias.findUnique({
            where: { categoria_id: id },
        });
        if (!record) return null;
        return Categorias.create(record);
    }

    async findByNombre(nombre: string): Promise<Categorias | null> {
        const record = await this.prisma.categorias.findUnique({
            where: { nombre: nombre },
        });
        if (!record) return null;
        return Categorias.create(record);
    }

    async update(id: string, entity: Partial<Categorias>): Promise<Categorias> {
        const updated = await this.prisma.categorias.update({
            where: { categoria_id: id },
            data: {
                nombre: entity.nombre,
                descripcion: entity.descripcion,
                fecha_creacion: entity.fecha_creacion,
            },
        });
        return Categorias.create(updated);
    }

    async delete(id: string): Promise<void> {
        await this.prisma.categorias.delete({
            where: { categoria_id: id },
        });
    }
}
