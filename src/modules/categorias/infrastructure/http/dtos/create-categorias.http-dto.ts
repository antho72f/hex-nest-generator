import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsDateString } from 'class-validator';

export class CreateCategoriasHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Field nombre of Categorias.',
    })
    @IsString()
    nombre: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Description of the Categorias.',
        required: false,
    })
    @IsString()
    @IsOptional()
    descripcion?: string | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_creacion date/time for the Categorias.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_creacion?: Date | null;

}
