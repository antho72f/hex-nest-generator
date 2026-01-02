import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prestamos } from '../../../domain/entities/prestamos.entity';
import { PrestamosRepository } from '../../../domain/repositories/prestamos.repository';

@Injectable()
export class PrismaPrestamosRepository implements PrestamosRepository {

    constructor(private readonly prisma: PrismaService) { }

    async create(entity: Prestamos): Promise<Prestamos> {
        const created = await this.prisma.prestamos.create({
            data: {
                prestamo_id: entity.prestamo_id,
                libro_id: entity.libro_id,
                usuario_id: entity.usuario_id,
                fecha_prestamo: entity.fecha_prestamo,
                fecha_devolucion_prevista: entity.fecha_devolucion_prevista,
                fecha_devolucion_real: entity.fecha_devolucion_real,
                estado_id: entity.estado_id,
                observaciones: entity.observaciones,
                fecha_creacion: entity.fecha_creacion,
            },
        });
        return Prestamos.create(created);
    }

    async findAll(): Promise<Prestamos[]> {
        const records = await this.prisma.prestamos.findMany();
        return records.map(record => Prestamos.create(record));
    }

    async findById(id: string): Promise<Prestamos | null> {
        const record = await this.prisma.prestamos.findUnique({
            where: { prestamo_id: id },
        });
        if (!record) return null;
        return Prestamos.create(record);
    }

    async update(id: string, entity: Partial<Prestamos>): Promise<Prestamos> {
        const updated = await this.prisma.prestamos.update({
            where: { prestamo_id: id },
            data: {
                libro_id: entity.libro_id,
                usuario_id: entity.usuario_id,
                fecha_prestamo: entity.fecha_prestamo,
                fecha_devolucion_prevista: entity.fecha_devolucion_prevista,
                fecha_devolucion_real: entity.fecha_devolucion_real,
                estado_id: entity.estado_id,
                observaciones: entity.observaciones,
                fecha_creacion: entity.fecha_creacion,
            },
        });
        return Prestamos.create(updated);
    }

    async delete(id: string): Promise<void> {
        await this.prisma.prestamos.delete({
            where: { prestamo_id: id },
        });
    }
}
