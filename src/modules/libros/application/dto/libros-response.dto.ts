import { Libros } from 'src/modules/libros/domain/entities/libros.entity';
import { Decimal } from '@prisma/client/runtime/client';
import { ToDecimal } from 'src/common/decorators/to-decimal.decorator';
import { toStrictDecimal, toDecimal } from 'src/common/utils/decimal.utils';

export class LibrosResponseDto {
    libro_id: string;
    isbn?: string | null;
    titulo: string;
    autor: string;
    editorial?: string | null;
    a_o_publicacion?: number | null;
    @ToDecimal()
    precio?: Decimal | null;

    stock?: number | null;
    categoria_id: string;
    estado_id: string;
    fecha_ingreso?: Date | null;
    fecha_creacion?: Date | null;

    static fromEntity(libros: Libros): LibrosResponseDto {
        const dto = new LibrosResponseDto();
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
