import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CategoriasController } from './controllers/categorias.controller';
import { CategoriasServiceImpl } from '../application/services/categorias.service.impl';
import { PrismaCategoriasRepository } from './repositories/prisma/categorias.prisma.repository';
import { CategoriasRepository } from '../domain/repositories/categorias.repository';
import { CategoriasService } from '../application/ports/categorias.service';

@Module({
    controllers: [CategoriasController],
    providers: [
        {
            provide: CategoriasService,
            useClass: CategoriasServiceImpl,
        },
        {
            provide: CategoriasRepository,
            useClass: PrismaCategoriasRepository,
        },
    ],
    exports: [CategoriasService],
    imports: [PrismaModule]
})
export class CategoriasModule { }
