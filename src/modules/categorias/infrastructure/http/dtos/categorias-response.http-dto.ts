import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Categorias } from 'src/modules/categorias/domain/entities/categorias.entity';

export class CategoriasResponseHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Categorias.',
    })
    categoria_id: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Field nombre of Categorias.',
    })
    nombre: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Description of the Categorias.',
        required: false,
    })
    descripcion?: string | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_creacion date/time for the Categorias.',
        required: false,
    })
    fecha_creacion?: Date | null;

    static fromEntity(categorias: Categorias): CategoriasResponseHttpDto {
        const dto = new CategoriasResponseHttpDto();
        dto.categoria_id = categorias.categoria_id;
        dto.nombre = categorias.nombre;
        dto.descripcion = categorias.descripcion;
        dto.fecha_creacion = categorias.fecha_creacion;
        return dto;
    }
}
