import { v4 as uuidv4 } from 'uuid';

export class Prestamos {
    constructor(
        public readonly prestamo_id: string,
        public libro_id: string,
        public usuario_id: string,
        public estado_id: string,
        public fecha_prestamo?: Date | null,
        public fecha_devolucion_prevista?: Date | null,
        public fecha_devolucion_real?: Date | null,
        public observaciones?: string | null,
        public fecha_creacion?: Date | null,
    ) { }

    static create(props: {
        prestamo_id?: string;
        libro_id: string;
        usuario_id: string;
        estado_id: string;
        fecha_prestamo?: Date | null;
        fecha_devolucion_prevista?: Date | null;
        fecha_devolucion_real?: Date | null;
        observaciones?: string | null;
        fecha_creacion?: Date | null;
    }): Prestamos {
        const { 
            prestamo_id = uuidv4(),
            libro_id,
            usuario_id,
            estado_id,
            fecha_prestamo = null,
            fecha_devolucion_prevista = null,
            fecha_devolucion_real = null,
            observaciones = null,
            fecha_creacion = null,
        } = props;

        return new Prestamos(
            prestamo_id,
            libro_id,
            usuario_id,
            estado_id,
            fecha_prestamo,
            fecha_devolucion_prevista,
            fecha_devolucion_real,
            observaciones,
            fecha_creacion,
        );
    }
}
