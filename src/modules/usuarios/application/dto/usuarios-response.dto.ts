import { Usuarios } from 'src/modules/usuarios/domain/entities/usuarios.entity';

export class UsuariosResponseDto {
    usuario_id: string;
    nombre: string;
    apellido: string;
    email: string;
    telefono?: string | null;
    direccion?: string | null;
    estado_id: string;
    fecha_registro?: Date | null;
    fecha_creacion?: Date | null;

    static fromEntity(usuarios: Usuarios): UsuariosResponseDto {
        const dto = new UsuariosResponseDto();
        dto.usuario_id = usuarios.usuario_id;
        dto.nombre = usuarios.nombre;
        dto.apellido = usuarios.apellido;
        dto.email = usuarios.email;
        dto.telefono = usuarios.telefono;
        dto.direccion = usuarios.direccion;
        dto.estado_id = usuarios.estado_id;
        dto.fecha_registro = usuarios.fecha_registro;
        dto.fecha_creacion = usuarios.fecha_creacion;
        return dto;
    }
}
