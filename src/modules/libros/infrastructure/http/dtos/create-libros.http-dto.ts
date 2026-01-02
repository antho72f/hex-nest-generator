import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber, IsDateString } from 'class-validator';
import { Decimal } from '@prisma/client/runtime/client';
import { ToDecimal } from 'src/common/decorators/to-decimal.decorator';
import { IsDecimal } from 'class-validator';

export class CreateLibrosHttpDto {
    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field isbn of Libros.',
        required: false,
    })
    @IsString()
    @IsOptional()
    isbn?: string | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Field titulo of Libros.',
    })
    @IsString()
    titulo: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Field autor of Libros.',
    })
    @IsString()
    autor: string;

    @ApiPropertyOptional({
        example: 'example-string',
        description: 'Field editorial of Libros.',
        required: false,
    })
    @IsString()
    @IsOptional()
    editorial?: string | null;

    @ApiPropertyOptional({
        example: 100,
        description: 'Field a_o_publicacion of Libros.',
        required: false,
    })
    @IsNumber()
    @IsOptional()
    a_o_publicacion?: number | null;

    @ApiPropertyOptional({
        example: 100,
        description: 'Field precio of Libros.',
        required: false,
    })
    @IsNumber()
    @IsOptional()
    @ToDecimal()
    @IsDecimal({ decimal_digits: '2' })
    precio?: Decimal;

    @ApiPropertyOptional({
        example: 100,
        description: 'Field stock of Libros.',
        required: false,
    })
    @IsNumber()
    @IsOptional()
    stock?: number | null;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Libros.',
    })
    @IsString()
    categoria_id: string;

    @ApiProperty({
        example: 'example-string',
        description: 'Unique identifier of the Libros.',
    })
    @IsString()
    estado_id: string;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_ingreso date/time for the Libros.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_ingreso?: Date | null;

    @ApiPropertyOptional({
        example: '2023-01-01T00:00:00.000Z',
        description: 'fecha_creacion date/time for the Libros.',
        required: false,
    })
    @IsDateString()
    @IsOptional()
    fecha_creacion?: Date | null;

}
