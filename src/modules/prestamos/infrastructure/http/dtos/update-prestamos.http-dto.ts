import { PartialType } from '@nestjs/swagger';
import { CreatePrestamosHttpDto } from './create-prestamos.http-dto';

export class UpdatePrestamosHttpDto extends PartialType(CreatePrestamosHttpDto) {}
