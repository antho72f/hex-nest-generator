import { HttpException, HttpStatus } from '@nestjs/common';

export class CategoriasNotFound extends HttpException {
    constructor(categoria_id: string) {
        super(`Categorias with categoria_id ${categoria_id} not found`, HttpStatus.NOT_FOUND);
        this.name = 'CategoriasNotFound';
    }
}

export class CategoriasNombreAlreadyExists extends HttpException {
    constructor(nombre: string) {
        super(`Categorias with nombre ${nombre} already exists`, HttpStatus.CONFLICT);
        this.name = 'CategoriasNombreAlreadyExists';
    }
}

