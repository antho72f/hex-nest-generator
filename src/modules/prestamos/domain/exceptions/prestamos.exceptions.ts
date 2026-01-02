import { HttpException, HttpStatus } from '@nestjs/common';

export class PrestamosNotFound extends HttpException {
    constructor(prestamo_id: string) {
        super(`Prestamos with prestamo_id ${prestamo_id} not found`, HttpStatus.NOT_FOUND);
        this.name = 'PrestamosNotFound';
    }
}

