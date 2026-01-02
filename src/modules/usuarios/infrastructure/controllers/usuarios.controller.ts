import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsuariosService } from '../../application/ports/usuarios.service';
import { UsuariosResponseHttpDto } from '../http/dtos/usuarios-response.http-dto';
import { CreateUsuariosHttpDto } from '../http/dtos/create-usuarios.http-dto';
import { UpdateUsuariosHttpDto } from '../http/dtos/update-usuarios.http-dto';

@ApiTags('Usuarios')
@Controller('Usuarios')
export class UsuariosController {
    constructor(private readonly usuariosService: UsuariosService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new usuarios' })
    @ApiResponse({ status: 201, description: 'Usuarios created', type: UsuariosResponseHttpDto })
    async create(@Body() createUsuariosDto: CreateUsuariosHttpDto) {
        return this.usuariosService.createUsuarios(createUsuariosDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all Usuarios' })
    @ApiResponse({ status: 200, description: 'List of Usuarios', type: [UsuariosResponseHttpDto] })
    async findAll() {
        return this.usuariosService.getAllUsuarioss();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a usuarios by ID' })
    @ApiResponse({ status: 200, description: 'Usuarios found', type: UsuariosResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Usuarios not found' })
    async findOne(@Param('id') id: string) {
        return this.usuariosService.getUsuariosById(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a usuarios' })
    @ApiResponse({ status: 200, description: 'Usuarios updated', type: UsuariosResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Usuarios not found' })
    async update(@Param('id') id: string, @Body() updateUsuariosDto: UpdateUsuariosHttpDto) {
        return this.usuariosService.updateUsuarios(id, updateUsuariosDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a usuarios' })
    @ApiResponse({ status: 204, description: 'Usuarios deleted' })
    @ApiResponse({ status: 404, description: 'Usuarios not found' })
    async remove(@Param('id') id: string) {
        return this.usuariosService.deleteUsuarios(id);
    }
}
