import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Usuarios } from 'src/modules/usuarios/domain/entities/usuarios.entity';

export class UsuariosResponseHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Usuarios.',
    })
    usuario_id: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Field nombre of Usuarios.',
    })
    nombre: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Field apellido of Usuarios.',
    })
    apellido: string;

    @ApiProperty({
        example: 'example@email.com',
        description: 'Email address of the Usuarios.',
    })
    email: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field telefono of Usuarios.',
        required: false,
    })
    telefono?: string | null;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field direccion of Usuarios.',
        required: false,
    })
    direccion?: string | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Usuarios.',
    })
    estado_id: string;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_registro date/time for the Usuarios.',
        required: false,
    })
    fecha_registro?: Date | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_creacion date/time for the Usuarios.',
        required: false,
    })
    fecha_creacion?: Date | null;

    static fromEntity(usuarios: Usuarios): UsuariosResponseHttpDto {
        const dto = new UsuariosResponseHttpDto();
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
