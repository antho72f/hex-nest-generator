import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateEstadosHttpDto {
    @ApiProperty({
        example: 'example-string',
        description: 'Field nombre of Estados.',
    })
    @IsString()
    nombre: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Description of the Estados.',
        required: false,
    })
    @IsString()
    @IsOptional()
    descripcion?: string | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Field tipo of Estados.',
    })
    @IsString()
    tipo: string;

}
