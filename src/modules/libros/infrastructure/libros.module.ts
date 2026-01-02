import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { LibrosController } from './controllers/libros.controller';
import { LibrosServiceImpl } from '../application/services/libros.service.impl';
import { PrismaLibrosRepository } from './repositories/prisma/libros.prisma.repository';
import { LibrosRepository } from '../domain/repositories/libros.repository';
import { LibrosService } from '../application/ports/libros.service';

@Module({
    controllers: [LibrosController],
    providers: [
        {
            provide: LibrosService,
            useClass: LibrosServiceImpl,
        },
        {
            provide: LibrosRepository,
            useClass: PrismaLibrosRepository,
        },
    ],
    exports: [LibrosService],
    imports: [PrismaModule]
})
export class LibrosModule { }
