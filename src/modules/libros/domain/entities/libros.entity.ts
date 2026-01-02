import { v4 as uuidv4 } from 'uuid';

export class Libros {
    constructor(
        public readonly libro_id: string,
        public titulo: string,
        public autor: string,
        public categoria_id: string,
        public estado_id: string,
        public isbn?: string | null,
        public editorial?: string | null,
        public a_o_publicacion?: number | null,
        public precio?: unknown | null,
        public stock?: number | null,
        public fecha_ingreso?: Date | null,
        public fecha_creacion?: Date | null,
    ) { }

    static create(props: {
        libro_id?: string;
        titulo: string;
        autor: string;
        categoria_id: string;
        estado_id: string;
        isbn?: string | null;
        editorial?: string | null;
        a_o_publicacion?: number | null;
        precio?: unknown | null;
        stock?: number | null;
        fecha_ingreso?: Date | null;
        fecha_creacion?: Date | null;
    }): Libros {
        const { 
            libro_id = uuidv4(),
            titulo,
            autor,
            categoria_id,
            estado_id,
            isbn = null,
            editorial = null,
            a_o_publicacion = null,
            precio = null,
            stock = null,
            fecha_ingreso = null,
            fecha_creacion = null,
        } = props;

        return new Libros(
            libro_id,
            titulo,
            autor,
            categoria_id,
            estado_id,
            isbn,
            editorial,
            a_o_publicacion,
            precio,
            stock,
            fecha_ingreso,
            fecha_creacion,
        );
    }
}
