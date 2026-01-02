import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsDateString } from 'class-validator';

export class CreatePrestamosHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Prestamos.',
    })
    @IsString()
    libro_id: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Prestamos.',
    })
    @IsString()
    usuario_id: string;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_prestamo date/time for the Prestamos.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_prestamo?: Date | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_devolucion_prevista date/time for the Prestamos.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_devolucion_prevista?: Date | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_devolucion_real date/time for the Prestamos.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_devolucion_real?: Date | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Prestamos.',
    })
    @IsString()
    estado_id: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field observaciones of Prestamos.',
        required: false,
    })
    @IsString()
    @IsOptional()
    observaciones?: string | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_creacion date/time for the Prestamos.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_creacion?: Date | null;

}
