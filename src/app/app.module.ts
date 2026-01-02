import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CategoriasModule } from 'src/modules/categorias/infrastructure/categorias.module';
import { EstadosModule } from 'src/modules/estados/infrastructure/estados.module';
import { LibrosModule } from 'src/modules/libros/infrastructure/libros.module';
import { PrestamosModule } from 'src/modules/prestamos/infrastructure/prestamos.module';
import { UsuariosModule } from 'src/modules/usuarios/infrastructure/usuarios.module';
@Module({
  imports: [PrismaModule, ConfigModule.forRoot({ isGlobal: true, cache: true }), CategoriasModule, EstadosModule, LibrosModule, PrestamosModule, UsuariosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
