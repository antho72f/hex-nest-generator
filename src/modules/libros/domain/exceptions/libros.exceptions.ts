import { HttpException, HttpStatus } from '@nestjs/common';

export class LibrosNotFound extends HttpException {
    constructor(libro_id: string) {
        super(`Libros with libro_id ${libro_id} not found`, HttpStatus.NOT_FOUND);
        this.name = 'LibrosNotFound';
    }
}

export class LibrosIsbnAlreadyExists extends HttpException {
    constructor(isbn: string) {
        super(`Libros with isbn ${isbn} already exists`, HttpStatus.CONFLICT);
        this.name = 'LibrosIsbnAlreadyExists';
    }
}

