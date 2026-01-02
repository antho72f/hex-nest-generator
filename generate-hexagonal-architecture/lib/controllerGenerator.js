const fs = require('fs');
const path = require('path');
const { BASE_DIR_MODULES } = require('./config');
const { capitalize } = require('./utils');

function generateControllerFile(model) {
    const entityName = model.name.toLowerCase();
    const className = capitalize(entityName);
    const controllerPath = path.join(BASE_DIR_MODULES, entityName, 'infrastructure', 'controllers', `${className}.controller.ts`);
    
    let content = `import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';\n`;
    content += `import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';\n`;
    content += `import { ${className}Service } from '../../application/ports/${entityName}.service';\n`;
    content += `import { ${className}ResponseHttpDto } from '../http/dtos/${entityName}-response.http-dto';\n`;
    content += `import { Create${className}HttpDto } from '../http/dtos/create-${entityName}.http-dto';\n`;
    content += `import { Update${className}HttpDto } from '../http/dtos/update-${entityName}.http-dto';\n\n`;
    
    content += `@ApiTags('${capitalize(className)}')\n`;
    content += `@Controller('${className.replace(/_/g, '-')}')\n`;
    content += `export class ${className}Controller {\n`;
    content += `    constructor(private readonly ${entityName}Service: ${className}Service) { }\n\n`;
    
    // CREATE
    content += `    @Post()\n`;
    content += `    @ApiOperation({ summary: 'Create a new ${entityName.replace(/_/g, ' ')}' })\n`;
    content += `    @ApiResponse({ status: 201, description: '${className} created', type: ${className}ResponseHttpDto })\n`;
    content += `    async create(@Body() create${className}Dto: Create${className}HttpDto) {\n`;
    content += `        return this.${entityName}Service.create${className}(create${className}Dto);\n`;
    content += `    }\n\n`;
    
    // FIND ALL
    content += `    @Get()\n`;
    content += `    @ApiOperation({ summary: 'Get all ${className.replace(/_/g, ' ')}' })\n`;
    content += `    @ApiResponse({ status: 200, description: 'List of ${className.replace(/_/g, ' ')}', type: [${className}ResponseHttpDto] })\n`;
    content += `    async findAll() {\n`;
    content += `        return this.${entityName}Service.getAll${className}s();\n`;
    content += `    }\n\n`;
    
    // FIND ONE
    content += `    @Get(':id')\n`;
    content += `    @ApiOperation({ summary: 'Get a ${entityName.replace(/_/g, ' ')} by ID' })\n`;
    content += `    @ApiResponse({ status: 200, description: '${className} found', type: ${className}ResponseHttpDto })\n`;
    content += `    @ApiResponse({ status: 404, description: '${className} not found' })\n`;
    content += `    async findOne(@Param('id') id: string) {\n`;
    content += `        return this.${entityName}Service.get${className}ById(id);\n`;
    content += `    }\n\n`;
    
    // UPDATE
    content += `    @Put(':id')\n`;
    content += `    @ApiOperation({ summary: 'Update a ${entityName.replace(/_/g, ' ')}' })\n`;
    content += `    @ApiResponse({ status: 200, description: '${className} updated', type: ${className}ResponseHttpDto })\n`;
    content += `    @ApiResponse({ status: 404, description: '${className} not found' })\n`;
    content += `    async update(@Param('id') id: string, @Body() update${className}Dto: Update${className}HttpDto) {\n`;
    content += `        return this.${entityName}Service.update${className}(id, update${className}Dto);\n`;
    content += `    }\n\n`;
    
    // DELETE
    content += `    @Delete(':id')\n`;
    content += `    @ApiOperation({ summary: 'Delete a ${entityName.replace(/_/g, ' ')}' })\n`;
    content += `    @ApiResponse({ status: 204, description: '${className} deleted' })\n`;
    content += `    @ApiResponse({ status: 404, description: '${className} not found' })\n`;
    content += `    async remove(@Param('id') id: string) {\n`;
    content += `        return this.${entityName}Service.delete${className}(id);\n`;
    content += `    }\n`;
    content += `}\n`;
    
    fs.writeFileSync(controllerPath, content);
}

module.exports = {
    generateControllerFile
};