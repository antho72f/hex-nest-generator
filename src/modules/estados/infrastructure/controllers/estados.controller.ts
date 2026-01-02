import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EstadosService } from '../../application/ports/estados.service';
import { EstadosResponseHttpDto } from '../http/dtos/estados-response.http-dto';
import { CreateEstadosHttpDto } from '../http/dtos/create-estados.http-dto';
import { UpdateEstadosHttpDto } from '../http/dtos/update-estados.http-dto';

@ApiTags('Estados')
@Controller('Estados')
export class EstadosController {
    constructor(private readonly estadosService: EstadosService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new estados' })
    @ApiResponse({ status: 201, description: 'Estados created', type: EstadosResponseHttpDto })
    async create(@Body() createEstadosDto: CreateEstadosHttpDto) {
        return this.estadosService.createEstados(createEstadosDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all Estados' })
    @ApiResponse({ status: 200, description: 'List of Estados', type: [EstadosResponseHttpDto] })
    async findAll() {
        return this.estadosService.getAllEstadoss();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a estados by ID' })
    @ApiResponse({ status: 200, description: 'Estados found', type: EstadosResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Estados not found' })
    async findOne(@Param('id') id: string) {
        return this.estadosService.getEstadosById(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a estados' })
    @ApiResponse({ status: 200, description: 'Estados updated', type: EstadosResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Estados not found' })
    async update(@Param('id') id: string, @Body() updateEstadosDto: UpdateEstadosHttpDto) {
        return this.estadosService.updateEstados(id, updateEstadosDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a estados' })
    @ApiResponse({ status: 204, description: 'Estados deleted' })
    @ApiResponse({ status: 404, description: 'Estados not found' })
    async remove(@Param('id') id: string) {
        return this.estadosService.deleteEstados(id);
    }
}
