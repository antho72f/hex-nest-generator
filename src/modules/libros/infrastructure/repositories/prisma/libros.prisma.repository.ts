import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Libros } from '../../../domain/entities/libros.entity';
import { LibrosRepository } from '../../../domain/repositories/libros.repository';
import { toDecimal, toStrictDecimal } from 'src/common/utils/decimal.utils';
import { Decimal } from '@prisma/client/runtime/client';

@Injectable()
export class PrismaLibrosRepository implements LibrosRepository {

    constructor(private readonly prisma: PrismaService) { }

    async create(entity: Libros): Promise<Libros> {
        const created = await this.prisma.libros.create({
            data: {
                libro_id: entity.libro_id,
                isbn: entity.isbn,
                titulo: entity.titulo,
                autor: entity.autor,
                editorial: entity.editorial,
                a_o_publicacion: entity.a_o_publicacion,
                precio: toDecimal(entity.precio as Decimal),
                stock: entity.stock,
                categoria_id: entity.categoria_id,
                estado_id: entity.estado_id,
                fecha_ingreso: entity.fecha_ingreso,
                fecha_creacion: entity.fecha_creacion,
            },
        });
        return Libros.create(created);
    }

    async findAll(): Promise<Libros[]> {
        const records = await this.prisma.libros.findMany();
        return records.map(record => Libros.create(record));
    }

    async findById(id: string): Promise<Libros | null> {
        const record = await this.prisma.libros.findUnique({
            where: { libro_id: id },
        });
        if (!record) return null;
        return Libros.create(record);
    }

    async findByIsbn(isbn: string): Promise<Libros | null> {
        const record = await this.prisma.libros.findUnique({
            where: { isbn: isbn },
        });
        if (!record) return null;
        return Libros.create(record);
    }

    async update(id: string, entity: Partial<Libros>): Promise<Libros> {
        const updated = await this.prisma.libros.update({
            where: { libro_id: id },
            data: {
                isbn: entity.isbn,
                titulo: entity.titulo,
                autor: entity.autor,
                editorial: entity.editorial,
                a_o_publicacion: entity.a_o_publicacion,
                precio: entity.precio !== undefined ? toDecimal(entity.precio as Decimal) : undefined,
                stock: entity.stock,
                categoria_id: entity.categoria_id,
                estado_id: entity.estado_id,
                fecha_ingreso: entity.fecha_ingreso,
                fecha_creacion: entity.fecha_creacion,
            },
        });
        return Libros.create(updated);
    }

    async delete(id: string): Promise<void> {
        await this.prisma.libros.delete({
            where: { libro_id: id },
        });
    }
}
