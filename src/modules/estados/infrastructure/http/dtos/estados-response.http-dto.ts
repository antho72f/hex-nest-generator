import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Estados } from 'src/modules/estados/domain/entities/estados.entity';

export class EstadosResponseHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Estados.',
    })
    estado_id: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Field nombre of Estados.',
    })
    nombre: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Description of the Estados.',
        required: false,
    })
    descripcion?: string | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Field tipo of Estados.',
    })
    tipo: string;

    static fromEntity(estados: Estados): EstadosResponseHttpDto {
        const dto = new EstadosResponseHttpDto();
        dto.estado_id = estados.estado_id;
        dto.nombre = estados.nombre;
        dto.descripcion = estados.descripcion;
        dto.tipo = estados.tipo;
        return dto;
    }
}
