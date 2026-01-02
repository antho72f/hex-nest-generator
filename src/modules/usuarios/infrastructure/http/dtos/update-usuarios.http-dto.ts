import { PartialType } from '@nestjs/swagger';
import { CreateUsuariosHttpDto } from './create-usuarios.http-dto';

export class UpdateUsuariosHttpDto extends PartialType(CreateUsuariosHttpDto) {}
