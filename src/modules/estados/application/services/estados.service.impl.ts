import { Injectable } from '@nestjs/common';
import { EstadosRepository } from '../../domain/repositories/estados.repository';
import { EstadosService } from '../ports/estados.service';
import { CreateEstadosDto } from '../dto/create-estados.dto';
import { UpdateEstadosDto } from '../dto/update-estados.dto';
import { EstadosResponseDto } from '../dto/estados-response.dto';
import { EstadosNotFound } from '../../domain/exceptions/estados.exceptions';
import { Estados } from '../../domain/entities/estados.entity';

@Injectable()
export class EstadosServiceImpl implements EstadosService {

    constructor(private readonly estadosRepository: EstadosRepository) { }

    async createEstados(data: CreateEstadosDto): Promise<EstadosResponseDto> {
        const estados = await this.estadosRepository.create(
            Estados.create(data)
        );
        return EstadosResponseDto.fromEntity(estados);
    }

    async getAllEstadoss(): Promise<EstadosResponseDto[]> {
        const estadoss = await this.estadosRepository.findAll();
        return estadoss.map(EstadosResponseDto.fromEntity);
    }

    async getEstadosById(estado_id: string): Promise<EstadosResponseDto> {
        const estados = await this.estadosRepository.findById(estado_id);
        if (!estados) {
            throw new EstadosNotFound(estado_id);
        }
        return EstadosResponseDto.fromEntity(estados);
    }

    async updateEstados(estado_id: string, data: UpdateEstadosDto): Promise<EstadosResponseDto> {
        const existing = await this.estadosRepository.findById(estado_id);
        if (!existing) {
            throw new EstadosNotFound(estado_id);
        }

        const updated = await this.estadosRepository.update(estado_id, data);
        return EstadosResponseDto.fromEntity(updated);
    }

    async deleteEstados(estado_id: string): Promise<void> {
        const exists = await this.estadosRepository.findById(estado_id);
        if (!exists) {
            throw new EstadosNotFound(estado_id);
        }
        await this.estadosRepository.delete(estado_id);
    }
}
