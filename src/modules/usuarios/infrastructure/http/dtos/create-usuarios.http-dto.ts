import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsEmail, IsDateString } from 'class-validator';

export class CreateUsuariosHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Field nombre of Usuarios.',
    })
    @IsString()
    nombre: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Field apellido of Usuarios.',
    })
    @IsString()
    apellido: string;

    @ApiProperty({
        example: 'example@email.com',
        description: 'Email address of the Usuarios.',
    })
    @IsString()
    @IsEmail()
    email: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field telefono of Usuarios.',
        required: false,
    })
    @IsString()
    @IsOptional()
    telefono?: string | null;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field direccion of Usuarios.',
        required: false,
    })
    @IsString()
    @IsOptional()
    direccion?: string | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Usuarios.',
    })
    @IsString()
    estado_id: string;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_registro date/time for the Usuarios.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_registro?: Date | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_creacion date/time for the Usuarios.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_creacion?: Date | null;

}
