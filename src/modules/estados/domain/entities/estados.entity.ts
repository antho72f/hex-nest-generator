import { v4 as uuidv4 } from 'uuid';

export class Estados {
    constructor(
        public readonly estado_id: string,
        public nombre: string,
        public tipo: string,
        public descripcion?: string | null,
    ) { }

    static create(props: {
        estado_id?: string;
        nombre: string;
        tipo: string;
        descripcion?: string | null;
    }): Estados {
        const { 
            estado_id = uuidv4(),
            nombre,
            tipo,
            descripcion = null,
        } = props;

        return new Estados(
            estado_id,
            nombre,
            tipo,
            descripcion,
        );
    }
}
