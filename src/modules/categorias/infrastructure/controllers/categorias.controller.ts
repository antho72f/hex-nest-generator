import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CategoriasService } from '../../application/ports/categorias.service';
import { CategoriasResponseHttpDto } from '../http/dtos/categorias-response.http-dto';
import { CreateCategoriasHttpDto } from '../http/dtos/create-categorias.http-dto';
import { UpdateCategoriasHttpDto } from '../http/dtos/update-categorias.http-dto';

@ApiTags('Categorias')
@Controller('Categorias')
export class CategoriasController {
    constructor(private readonly categoriasService: CategoriasService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new categorias' })
    @ApiResponse({ status: 201, description: 'Categorias created', type: CategoriasResponseHttpDto })
    async create(@Body() createCategoriasDto: CreateCategoriasHttpDto) {
        return this.categoriasService.createCategorias(createCategoriasDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all Categorias' })
    @ApiResponse({ status: 200, description: 'List of Categorias', type: [CategoriasResponseHttpDto] })
    async findAll() {
        return this.categoriasService.getAllCategoriass();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a categorias by ID' })
    @ApiResponse({ status: 200, description: 'Categorias found', type: CategoriasResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Categorias not found' })
    async findOne(@Param('id') id: string) {
        return this.categoriasService.getCategoriasById(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a categorias' })
    @ApiResponse({ status: 200, description: 'Categorias updated', type: CategoriasResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Categorias not found' })
    async update(@Param('id') id: string, @Body() updateCategoriasDto: UpdateCategoriasHttpDto) {
        return this.categoriasService.updateCategorias(id, updateCategoriasDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a categorias' })
    @ApiResponse({ status: 204, description: 'Categorias deleted' })
    @ApiResponse({ status: 404, description: 'Categorias not found' })
    async remove(@Param('id') id: string) {
        return this.categoriasService.deleteCategorias(id);
    }
}
