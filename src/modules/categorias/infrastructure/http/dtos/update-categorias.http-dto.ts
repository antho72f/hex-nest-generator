import { PartialType } from '@nestjs/swagger';
import { CreateCategoriasHttpDto } from './create-categorias.http-dto';

export class UpdateCategoriasHttpDto extends PartialType(CreateCategoriasHttpDto) {}
