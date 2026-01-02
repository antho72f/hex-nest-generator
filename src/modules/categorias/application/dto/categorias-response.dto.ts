import { Categorias } from 'src/modules/categorias/domain/entities/categorias.entity';

export class CategoriasResponseDto {
    categoria_id: string;
    nombre: string;
    descripcion?: string | null;
    fecha_creacion?: Date | null;

    static fromEntity(categorias: Categorias): CategoriasResponseDto {
        const dto = new CategoriasResponseDto();
        dto.categoria_id = categorias.categoria_id;
        dto.nombre = categorias.nombre;
        dto.descripcion = categorias.descripcion;
        dto.fecha_creacion = categorias.fecha_creacion;
        return dto;
    }
}
