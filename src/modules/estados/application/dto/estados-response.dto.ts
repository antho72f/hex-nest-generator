import { Estados } from 'src/modules/estados/domain/entities/estados.entity';

export class EstadosResponseDto {
    estado_id: string;
    nombre: string;
    descripcion?: string | null;
    tipo: string;

    static fromEntity(estados: Estados): EstadosResponseDto {
        const dto = new EstadosResponseDto();
        dto.estado_id = estados.estado_id;
        dto.nombre = estados.nombre;
        dto.descripcion = estados.descripcion;
        dto.tipo = estados.tipo;
        return dto;
    }
}
