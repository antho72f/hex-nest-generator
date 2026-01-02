import { Injectable } from '@nestjs/common';
import { UsuariosRepository } from '../../domain/repositories/usuarios.repository';
import { UsuariosService } from '../ports/usuarios.service';
import { CreateUsuariosDto } from '../dto/create-usuarios.dto';
import { UpdateUsuariosDto } from '../dto/update-usuarios.dto';
import { UsuariosResponseDto } from '../dto/usuarios-response.dto';
import { UsuariosNotFound } from '../../domain/exceptions/usuarios.exceptions';
import { UsuariosEmailAlreadyExists } from '../../domain/exceptions/usuarios.exceptions';
import { Usuarios } from '../../domain/entities/usuarios.entity';

@Injectable()
export class UsuariosServiceImpl implements UsuariosService {

    constructor(private readonly usuariosRepository: UsuariosRepository) { }

    async createUsuarios(data: CreateUsuariosDto): Promise<UsuariosResponseDto> {
        if (data.email != null) {
            const existingByEmail = await this.usuariosRepository.findByEmail(data.email);
            if (existingByEmail) {
                throw new UsuariosEmailAlreadyExists(data.email);
            }
        }

        const usuarios = await this.usuariosRepository.create(
            Usuarios.create(data)
        );
        return UsuariosResponseDto.fromEntity(usuarios);
    }

    async getAllUsuarioss(): Promise<UsuariosResponseDto[]> {
        const usuarioss = await this.usuariosRepository.findAll();
        return usuarioss.map(UsuariosResponseDto.fromEntity);
    }

    async getUsuariosById(usuario_id: string): Promise<UsuariosResponseDto> {
        const usuarios = await this.usuariosRepository.findById(usuario_id);
        if (!usuarios) {
            throw new UsuariosNotFound(usuario_id);
        }
        return UsuariosResponseDto.fromEntity(usuarios);
    }

    async updateUsuarios(usuario_id: string, data: UpdateUsuariosDto): Promise<UsuariosResponseDto> {
        const existing = await this.usuariosRepository.findById(usuario_id);
        if (!existing) {
            throw new UsuariosNotFound(usuario_id);
        }

        if (data.email != null && data.email !== existing.email) {
            const emailExists = await this.usuariosRepository.findByEmail(data.email);
            if (emailExists) {
                throw new UsuariosEmailAlreadyExists(data.email);
            }
        }

        const updated = await this.usuariosRepository.update(usuario_id, data);
        return UsuariosResponseDto.fromEntity(updated);
    }

    async deleteUsuarios(usuario_id: string): Promise<void> {
        const exists = await this.usuariosRepository.findById(usuario_id);
        if (!exists) {
            throw new UsuariosNotFound(usuario_id);
        }
        await this.usuariosRepository.delete(usuario_id);
    }
}
