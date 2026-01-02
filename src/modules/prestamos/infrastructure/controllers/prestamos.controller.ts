import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PrestamosService } from '../../application/ports/prestamos.service';
import { PrestamosResponseHttpDto } from '../http/dtos/prestamos-response.http-dto';
import { CreatePrestamosHttpDto } from '../http/dtos/create-prestamos.http-dto';
import { UpdatePrestamosHttpDto } from '../http/dtos/update-prestamos.http-dto';

@ApiTags('Prestamos')
@Controller('Prestamos')
export class PrestamosController {
    constructor(private readonly prestamosService: PrestamosService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new prestamos' })
    @ApiResponse({ status: 201, description: 'Prestamos created', type: PrestamosResponseHttpDto })
    async create(@Body() createPrestamosDto: CreatePrestamosHttpDto) {
        return this.prestamosService.createPrestamos(createPrestamosDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all Prestamos' })
    @ApiResponse({ status: 200, description: 'List of Prestamos', type: [PrestamosResponseHttpDto] })
    async findAll() {
        return this.prestamosService.getAllPrestamoss();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a prestamos by ID' })
    @ApiResponse({ status: 200, description: 'Prestamos found', type: PrestamosResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Prestamos not found' })
    async findOne(@Param('id') id: string) {
        return this.prestamosService.getPrestamosById(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a prestamos' })
    @ApiResponse({ status: 200, description: 'Prestamos updated', type: PrestamosResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Prestamos not found' })
    async update(@Param('id') id: string, @Body() updatePrestamosDto: UpdatePrestamosHttpDto) {
        return this.prestamosService.updatePrestamos(id, updatePrestamosDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a prestamos' })
    @ApiResponse({ status: 204, description: 'Prestamos deleted' })
    @ApiResponse({ status: 404, description: 'Prestamos not found' })
    async remove(@Param('id') id: string) {
        return this.prestamosService.deletePrestamos(id);
    }
}
