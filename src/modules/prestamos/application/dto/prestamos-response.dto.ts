import { Prestamos } from 'src/modules/prestamos/domain/entities/prestamos.entity';

export class PrestamosResponseDto {
    prestamo_id: string;
    libro_id: string;
    usuario_id: string;
    fecha_prestamo?: Date | null;
    fecha_devolucion_prevista?: Date | null;
    fecha_devolucion_real?: Date | null;
    estado_id: string;
    observaciones?: string | null;
    fecha_creacion?: Date | null;

    static fromEntity(prestamos: Prestamos): PrestamosResponseDto {
        const dto = new PrestamosResponseDto();
        dto.prestamo_id = prestamos.prestamo_id;
        dto.libro_id = prestamos.libro_id;
        dto.usuario_id = prestamos.usuario_id;
        dto.fecha_prestamo = prestamos.fecha_prestamo;
        dto.fecha_devolucion_prevista = prestamos.fecha_devolucion_prevista;
        dto.fecha_devolucion_real = prestamos.fecha_devolucion_real;
        dto.estado_id = prestamos.estado_id;
        dto.observaciones = prestamos.observaciones;
        dto.fecha_creacion = prestamos.fecha_creacion;
        return dto;
    }
}
