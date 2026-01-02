import { PartialType } from '@nestjs/swagger';
import { CreateLibrosHttpDto } from './create-libros.http-dto';

export class UpdateLibrosHttpDto extends PartialType(CreateLibrosHttpDto) {}
