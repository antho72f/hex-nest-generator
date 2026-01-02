import { Decimal } from '@prisma/client/runtime/client';
import { ToDecimal } from 'src/common/decorators/to-decimal.decorator';

export class CreateLibrosDto {
  isbn?: string | null;
  titulo: string;
  autor: string;
  editorial?: string | null;
  a_o_publicacion?: number | null;
  @ToDecimal()
  precio?: Decimal;

  stock?: number | null;
  categoria_id: string;
  estado_id: string;
  fecha_ingreso?: Date | null;
  fecha_creacion?: Date | null;
}
