import { v4 as uuidv4 } from 'uuid';

export class Usuarios {
    constructor(
        public readonly usuario_id: string,
        public nombre: string,
        public apellido: string,
        public email: string,
        public estado_id: string,
        public telefono?: string | null,
        public direccion?: string | null,
        public fecha_registro?: Date | null,
        public fecha_creacion?: Date | null,
    ) { }

    static create(props: {
        usuario_id?: string;
        nombre: string;
        apellido: string;
        email: string;
        estado_id: string;
        telefono?: string | null;
        direccion?: string | null;
        fecha_registro?: Date | null;
        fecha_creacion?: Date | null;
    }): Usuarios {
        const { 
            usuario_id = uuidv4(),
            nombre,
            apellido,
            email,
            estado_id,
            telefono = null,
            direccion = null,
            fecha_registro = null,
            fecha_creacion = null,
        } = props;

        return new Usuarios(
            usuario_id,
            nombre,
            apellido,
            email,
            estado_id,
            telefono,
            direccion,
            fecha_registro,
            fecha_creacion,
        );
    }
}
