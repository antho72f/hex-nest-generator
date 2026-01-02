import { Injectable } from '@nestjs/common';
import { LibrosRepository } from '../../domain/repositories/libros.repository';
import { LibrosService } from '../ports/libros.service';
import { CreateLibrosDto } from '../dto/create-libros.dto';
import { UpdateLibrosDto } from '../dto/update-libros.dto';
import { LibrosResponseDto } from '../dto/libros-response.dto';
import { LibrosNotFound } from '../../domain/exceptions/libros.exceptions';
import { LibrosIsbnAlreadyExists } from '../../domain/exceptions/libros.exceptions';
import { Libros } from '../../domain/entities/libros.entity';

@Injectable()
export class LibrosServiceImpl implements LibrosService {

    constructor(private readonly librosRepository: LibrosRepository) { }

    async createLibros(data: CreateLibrosDto): Promise<LibrosResponseDto> {
        if (data.isbn != null) {
            const existingByIsbn = await this.librosRepository.findByIsbn(data.isbn);
            if (existingByIsbn) {
                throw new LibrosIsbnAlreadyExists(data.isbn);
            }
        }

        const libros = await this.librosRepository.create(
            Libros.create(data)
        );
        return LibrosResponseDto.fromEntity(libros);
    }

    async getAllLibross(): Promise<LibrosResponseDto[]> {
        const libross = await this.librosRepository.findAll();
        return libross.map(LibrosResponseDto.fromEntity);
    }

    async getLibrosById(libro_id: string): Promise<LibrosResponseDto> {
        const libros = await this.librosRepository.findById(libro_id);
        if (!libros) {
            throw new LibrosNotFound(libro_id);
        }
        return LibrosResponseDto.fromEntity(libros);
    }

    async updateLibros(libro_id: string, data: UpdateLibrosDto): Promise<LibrosResponseDto> {
        const existing = await this.librosRepository.findById(libro_id);
        if (!existing) {
            throw new LibrosNotFound(libro_id);
        }

        if (data.isbn != null && data.isbn !== existing.isbn) {
            const isbnExists = await this.librosRepository.findByIsbn(data.isbn);
            if (isbnExists) {
                throw new LibrosIsbnAlreadyExists(data.isbn);
            }
        }

        const updated = await this.librosRepository.update(libro_id, data);
        return LibrosResponseDto.fromEntity(updated);
    }

    async deleteLibros(libro_id: string): Promise<void> {
        const exists = await this.librosRepository.findById(libro_id);
        if (!exists) {
            throw new LibrosNotFound(libro_id);
        }
        await this.librosRepository.delete(libro_id);
    }
}
