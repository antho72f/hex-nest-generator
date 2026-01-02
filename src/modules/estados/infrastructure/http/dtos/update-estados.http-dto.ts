import { PartialType } from '@nestjs/swagger';
import { CreateEstadosHttpDto } from './create-estados.http-dto';

export class UpdateEstadosHttpDto extends PartialType(CreateEstadosHttpDto) {}
