import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Libros } from 'src/modules/libros/domain/entities/libros.entity';
import { Decimal } from '@prisma/client/runtime/client';
import { ToDecimal } from 'src/common/decorators/to-decimal.decorator';
import { toStrictDecimal, toDecimal } from 'src/common/utils/decimal.utils';

export class LibrosResponseHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Libros.',
    })
    libro_id: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field isbn of Libros.',
        required: false,
    })
    isbn?: string | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Field titulo of Libros.',
    })
    titulo: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Field autor of Libros.',
    })
    autor: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field editorial of Libros.',
        required: false,
    })
    editorial?: string | null;

    @ApiPropertyOptional({
        example: 100,
        description: 'Field a_o_publicacion of Libros.',
        required: false,
    })
    a_o_publicacion?: number | null;

    @ApiPropertyOptional({
        example: 100,
        description: 'Field precio of Libros.',
        required: false,
    })
    @ToDecimal()
    precio?: Decimal | null;

    @ApiPropertyOptional({
        example: 100,
        description: 'Field stock of Libros.',
        required: false,
    })
    stock?: number | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Libros.',
    })
    categoria_id: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Libros.',
    })
    estado_id: string;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_ingreso date/time for the Libros.',
        required: false,
    })
    fecha_ingreso?: Date | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_creacion date/time for the Libros.',
        required: false,
    })
    fecha_creacion?: Date | null;

    static fromEntity(libros: Libros): LibrosResponseHttpDto {
        const dto = new LibrosResponseHttpDto();
        dto.libro_id = libros.libro_id;
        dto.isbn = libros.isbn;
        dto.titulo = libros.titulo;
        dto.autor = libros.autor;
        dto.editorial = libros.editorial;
        dto.a_o_publicacion = libros.a_o_publicacion;
        dto.precio = toDecimal(libros.precio as Decimal);
        dto.stock = libros.stock;
        dto.categoria_id = libros.categoria_id;
        dto.estado_id = libros.estado_id;
        dto.fecha_ingreso = libros.fecha_ingreso;
        dto.fecha_creacion = libros.fecha_creacion;
        return dto;
    }
}
