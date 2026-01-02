import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PrestamosController } from './controllers/prestamos.controller';
import { PrestamosServiceImpl } from '../application/services/prestamos.service.impl';
import { PrismaPrestamosRepository } from './repositories/prisma/prestamos.prisma.repository';
import { PrestamosRepository } from '../domain/repositories/prestamos.repository';
import { PrestamosService } from '../application/ports/prestamos.service';

@Module({
    controllers: [PrestamosController],
    providers: [
        {
            provide: PrestamosService,
            useClass: PrestamosServiceImpl,
        },
        {
            provide: PrestamosRepository,
            useClass: PrismaPrestamosRepository,
        },
    ],
    exports: [PrestamosService],
    imports: [PrismaModule]
})
export class PrestamosModule { }
