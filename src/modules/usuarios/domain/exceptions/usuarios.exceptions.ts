import { HttpException, HttpStatus } from '@nestjs/common';

export class UsuariosNotFound extends HttpException {
    constructor(usuario_id: string) {
        super(`Usuarios with usuario_id ${usuario_id} not found`, HttpStatus.NOT_FOUND);
        this.name = 'UsuariosNotFound';
    }
}

export class UsuariosEmailAlreadyExists extends HttpException {
    constructor(email: string) {
        super(`Usuarios with email ${email} already exists`, HttpStatus.CONFLICT);
        this.name = 'UsuariosEmailAlreadyExists';
    }
}

