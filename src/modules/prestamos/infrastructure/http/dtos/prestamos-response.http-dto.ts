import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Prestamos } from 'src/modules/prestamos/domain/entities/prestamos.entity';

export class PrestamosResponseHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Prestamos.',
    })
    prestamo_id: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Prestamos.',
    })
    libro_id: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Prestamos.',
    })
    usuario_id: string;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_prestamo date/time for the Prestamos.',
        required: false,
    })
    fecha_prestamo?: Date | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_devolucion_prevista date/time for the Prestamos.',
        required: false,
    })
    fecha_devolucion_prevista?: Date | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_devolucion_real date/time for the Prestamos.',
        required: false,
    })
    fecha_devolucion_real?: Date | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Prestamos.',
    })
    estado_id: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field observaciones of Prestamos.',
        required: false,
    })
    observaciones?: string | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_creacion date/time for the Prestamos.',
        required: false,
    })
    fecha_creacion?: Date | null;

    static fromEntity(prestamos: Prestamos): PrestamosResponseHttpDto {
        const dto = new PrestamosResponseHttpDto();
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
