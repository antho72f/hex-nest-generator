import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { LibrosService } from '../../application/ports/libros.service';
import { LibrosResponseHttpDto } from '../http/dtos/libros-response.http-dto';
import { CreateLibrosHttpDto } from '../http/dtos/create-libros.http-dto';
import { UpdateLibrosHttpDto } from '../http/dtos/update-libros.http-dto';

@ApiTags('Libros')
@Controller('Libros')
export class LibrosController {
    constructor(private readonly librosService: LibrosService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new libros' })
    @ApiResponse({ status: 201, description: 'Libros created', type: LibrosResponseHttpDto })
    async create(@Body() createLibrosDto: CreateLibrosHttpDto) {
        return this.librosService.createLibros(createLibrosDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all Libros' })
    @ApiResponse({ status: 200, description: 'List of Libros', type: [LibrosResponseHttpDto] })
    async findAll() {
        return this.librosService.getAllLibross();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a libros by ID' })
    @ApiResponse({ status: 200, description: 'Libros found', type: LibrosResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Libros not found' })
    async findOne(@Param('id') id: string) {
        return this.librosService.getLibrosById(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a libros' })
    @ApiResponse({ status: 200, description: 'Libros updated', type: LibrosResponseHttpDto })
    @ApiResponse({ status: 404, description: 'Libros not found' })
    async update(@Param('id') id: string, @Body() updateLibrosDto: UpdateLibrosHttpDto) {
        return this.librosService.updateLibros(id, updateLibrosDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a libros' })
    @ApiResponse({ status: 204, description: 'Libros deleted' })
    @ApiResponse({ status: 404, description: 'Libros not found' })
    async remove(@Param('id') id: string) {
        return this.librosService.deleteLibros(id);
    }
}
