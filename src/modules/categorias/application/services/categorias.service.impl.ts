import { Injectable } from '@nestjs/common';
import { CategoriasRepository } from '../../domain/repositories/categorias.repository';
import { CategoriasService } from '../ports/categorias.service';
import { CreateCategoriasDto } from '../dto/create-categorias.dto';
import { UpdateCategoriasDto } from '../dto/update-categorias.dto';
import { CategoriasResponseDto } from '../dto/categorias-response.dto';
import { CategoriasNotFound } from '../../domain/exceptions/categorias.exceptions';
import { CategoriasNombreAlreadyExists } from '../../domain/exceptions/categorias.exceptions';
import { Categorias } from '../../domain/entities/categorias.entity';

@Injectable()
export class CategoriasServiceImpl implements CategoriasService {

    constructor(private readonly categoriasRepository: CategoriasRepository) { }

    async createCategorias(data: CreateCategoriasDto): Promise<CategoriasResponseDto> {
        if (data.nombre != null) {
            const existingByNombre = await this.categoriasRepository.findByNombre(data.nombre);
            if (existingByNombre) {
                throw new CategoriasNombreAlreadyExists(data.nombre);
            }
        }

        const categorias = await this.categoriasRepository.create(
            Categorias.create(data)
        );
        return CategoriasResponseDto.fromEntity(categorias);
    }

    async getAllCategoriass(): Promise<CategoriasResponseDto[]> {
        const categoriass = await this.categoriasRepository.findAll();
        return categoriass.map(CategoriasResponseDto.fromEntity);
    }

    async getCategoriasById(categoria_id: string): Promise<CategoriasResponseDto> {
        const categorias = await this.categoriasRepository.findById(categoria_id);
        if (!categorias) {
            throw new CategoriasNotFound(categoria_id);
        }
        return CategoriasResponseDto.fromEntity(categorias);
    }

    async updateCategorias(categoria_id: string, data: UpdateCategoriasDto): Promise<CategoriasResponseDto> {
        const existing = await this.categoriasRepository.findById(categoria_id);
        if (!existing) {
            throw new CategoriasNotFound(categoria_id);
        }

        if (data.nombre != null && data.nombre !== existing.nombre) {
            const nombreExists = await this.categoriasRepository.findByNombre(data.nombre);
            if (nombreExists) {
                throw new CategoriasNombreAlreadyExists(data.nombre);
            }
        }

        const updated = await this.categoriasRepository.update(categoria_id, data);
        return CategoriasResponseDto.fromEntity(updated);
    }

    async deleteCategorias(categoria_id: string): Promise<void> {
        const exists = await this.categoriasRepository.findById(categoria_id);
        if (!exists) {
            throw new CategoriasNotFound(categoria_id);
        }
        await this.categoriasRepository.delete(categoria_id);
    }
}
