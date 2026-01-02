import { Injectable } from '@nestjs/common';
import { PrestamosRepository } from '../../domain/repositories/prestamos.repository';
import { PrestamosService } from '../ports/prestamos.service';
import { CreatePrestamosDto } from '../dto/create-prestamos.dto';
import { UpdatePrestamosDto } from '../dto/update-prestamos.dto';
import { PrestamosResponseDto } from '../dto/prestamos-response.dto';
import { PrestamosNotFound } from '../../domain/exceptions/prestamos.exceptions';
import { Prestamos } from '../../domain/entities/prestamos.entity';

@Injectable()
export class PrestamosServiceImpl implements PrestamosService {

    constructor(private readonly prestamosRepository: PrestamosRepository) { }

    async createPrestamos(data: CreatePrestamosDto): Promise<PrestamosResponseDto> {
        const prestamos = await this.prestamosRepository.create(
            Prestamos.create(data)
        );
        return PrestamosResponseDto.fromEntity(prestamos);
    }

    async getAllPrestamoss(): Promise<PrestamosResponseDto[]> {
        const prestamoss = await this.prestamosRepository.findAll();
        return prestamoss.map(PrestamosResponseDto.fromEntity);
    }

    async getPrestamosById(prestamo_id: string): Promise<PrestamosResponseDto> {
        const prestamos = await this.prestamosRepository.findById(prestamo_id);
        if (!prestamos) {
            throw new PrestamosNotFound(prestamo_id);
        }
        return PrestamosResponseDto.fromEntity(prestamos);
    }

    async updatePrestamos(prestamo_id: string, data: UpdatePrestamosDto): Promise<PrestamosResponseDto> {
        const existing = await this.prestamosRepository.findById(prestamo_id);
        if (!existing) {
            throw new PrestamosNotFound(prestamo_id);
        }

        const updated = await this.prestamosRepository.update(prestamo_id, data);
        return PrestamosResponseDto.fromEntity(updated);
    }

    async deletePrestamos(prestamo_id: string): Promise<void> {
        const exists = await this.prestamosRepository.findById(prestamo_id);
        if (!exists) {
            throw new PrestamosNotFound(prestamo_id);
        }
        await this.prestamosRepository.delete(prestamo_id);
    }
}
