import { HttpException, HttpStatus } from '@nestjs/common';

export class EstadosNotFound extends HttpException {
    constructor(estado_id: string) {
        super(`Estados with estado_id ${estado_id} not found`, HttpStatus.NOT_FOUND);
        this.name = 'EstadosNotFound';
    }
}

