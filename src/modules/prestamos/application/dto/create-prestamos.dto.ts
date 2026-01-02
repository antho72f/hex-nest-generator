export class CreatePrestamosDto {
  libro_id: string;
  usuario_id: string;
  fecha_prestamo?: Date | null;
  fecha_devolucion_prevista?: Date | null;
  fecha_devolucion_real?: Date | null;
  estado_id: string;
  observaciones?: string | null;
  fecha_creacion?: Date | null;
}
