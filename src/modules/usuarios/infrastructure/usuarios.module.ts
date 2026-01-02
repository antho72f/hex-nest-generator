import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UsuariosController } from './controllers/usuarios.controller';
import { UsuariosServiceImpl } from '../application/services/usuarios.service.impl';
import { PrismaUsuariosRepository } from './repositories/prisma/usuarios.prisma.repository';
import { UsuariosRepository } from '../domain/repositories/usuarios.repository';
import { UsuariosService } from '../application/ports/usuarios.service';

@Module({
    controllers: [UsuariosController],
    providers: [
        {
            provide: UsuariosService,
            useClass: UsuariosServiceImpl,
        },
        {
            provide: UsuariosRepository,
            useClass: PrismaUsuariosRepository,
        },
    ],
    exports: [UsuariosService],
    imports: [PrismaModule]
})
export class UsuariosModule { }
