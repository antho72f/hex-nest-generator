import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { EstadosController } from './controllers/estados.controller';
import { EstadosServiceImpl } from '../application/services/estados.service.impl';
import { PrismaEstadosRepository } from './repositories/prisma/estados.prisma.repository';
import { EstadosRepository } from '../domain/repositories/estados.repository';
import { EstadosService } from '../application/ports/estados.service';

@Module({
    controllers: [EstadosController],
    providers: [
        {
            provide: EstadosService,
            useClass: EstadosServiceImpl,
        },
        {
            provide: EstadosRepository,
            useClass: PrismaEstadosRepository,
        },
    ],
    exports: [EstadosService],
    imports: [PrismaModule]
})
export class EstadosModule { }
