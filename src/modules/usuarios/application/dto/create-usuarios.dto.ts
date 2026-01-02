export class CreateUsuariosDto {
  nombre: string;
  apellido: string;
  email: string;
  telefono?: string | null;
  direccion?: string | null;
  estado_id: string;
  fecha_registro?: Date | null;
  fecha_creacion?: Date | null;
}
