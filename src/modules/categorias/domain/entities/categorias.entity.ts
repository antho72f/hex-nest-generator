import { v4 as uuidv4 } from 'uuid';

export class Categorias {
    constructor(
        public readonly categoria_id: string,
        public nombre: string,
        public descripcion?: string | null,
        public fecha_creacion?: Date | null,
    ) { }

    static create(props: {
        categoria_id?: string;
        nombre: string;
        descripcion?: string | null;
        fecha_creacion?: Date | null;
    }): Categorias {
        const { 
            categoria_id = uuidv4(),
            nombre,
            descripcion = null,
            fecha_creacion = null,
        } = props;

        return new Categorias(
            categoria_id,
            nombre,
            descripcion,
            fecha_creacion,
        );
    }
}
