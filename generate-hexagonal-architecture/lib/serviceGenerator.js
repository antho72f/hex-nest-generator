// lib/serviceGenerator.js
const fs = require('fs');
const path = require('path');
const { BASE_DIR_MODULES } = require('./config');
const { capitalize } = require('./utils');

function generateServiceFiles(model) {
    const entityName = model.name.toLowerCase();
    const className = capitalize(entityName);
    
    generateServiceInterface(entityName, className, model);
    
    generateServiceImpl(entityName, className, model);
}

function generateServiceInterface(entityName, className, model) {
    const interfacePath = path.join(BASE_DIR_MODULES, entityName, 'application', 'ports', `${entityName}.service.ts`);
    
    let content = `import { Create${className}Dto } from "../dto/create-${entityName}.dto";\n`;
    content += `import { ${className}ResponseDto } from "../dto/${entityName}-response.dto";\n`;
    content += `import { Update${className}Dto } from "../dto/update-${entityName}.dto";\n\n`;
    
    content += `export abstract class ${className}Service {\n`;
    content += `    abstract create${className}(data: Create${className}Dto): Promise<${className}ResponseDto>;\n`;
    content += `    abstract getAll${className}s(): Promise<${className}ResponseDto[]>;\n`;
    content += `    abstract get${className}ById(id: string): Promise<${className}ResponseDto>;\n`;
    content += `    abstract update${className}(id: string, data: Update${className}Dto): Promise<${className}ResponseDto>;\n`;
    content += `    abstract delete${className}(id: string): Promise<void>;\n`;
    content += `}\n`;
    
    fs.writeFileSync(interfacePath, content);
}

function generateServiceImpl(entityName, className, model) {
    const servicePath = path.join(BASE_DIR_MODULES, entityName, 'application', 'services', `${entityName}.service.impl.ts`);
    const idField = model.fields.find(f => f.type.includes('@id'))?.name || 'id';
    const uniqueFields = model.fields.filter(f => f.type.includes('@unique'));
    
    let content = `import { Injectable } from '@nestjs/common';\n`;
    content += `import { ${className}Repository } from '../../domain/repositories/${entityName}.repository';\n`;
    content += `import { ${className}Service } from '../ports/${entityName}.service';\n`;
    content += `import { Create${className}Dto } from '../dto/create-${entityName}.dto';\n`;
    content += `import { Update${className}Dto } from '../dto/update-${entityName}.dto';\n`;
    content += `import { ${className}ResponseDto } from '../dto/${entityName}-response.dto';\n`;
    
    // Importar excepciones
    content += `import { ${className}NotFound } from '../../domain/exceptions/${entityName}.exceptions';\n`;
    if (uniqueFields.length > 0) {
        uniqueFields.forEach(field => {
            const fieldName = capitalize(field.name);
            content += `import { ${className}${fieldName}AlreadyExists } from '../../domain/exceptions/${entityName}.exceptions';\n`;
        });
    }
    content += `import { ${className} } from '../../domain/entities/${entityName}.entity';\n\n`;
    
    content += `@Injectable()\n`;
    content += `export class ${className}ServiceImpl implements ${className}Service {\n\n`;
    content += `    constructor(private readonly ${entityName}Repository: ${className}Repository) { }\n\n`;
    
    // CREATE METHOD
    content += `    async create${className}(data: Create${className}Dto): Promise<${className}ResponseDto> {\n`;
    uniqueFields.forEach(field => {
        content += `        if (data.${field.name} != null) {\n`;
        content += `            const existingBy${capitalize(field.name)} = await this.${entityName}Repository.findBy${capitalize(field.name)}(data.${field.name});\n`;
        content += `            if (existingBy${capitalize(field.name)}) {\n`;
        content += `                throw new ${className}${capitalize(field.name)}AlreadyExists(data.${field.name});\n`;
        content += `            }\n`;
        content += `        }\n\n`;
    });
    content += `        const ${entityName} = await this.${entityName}Repository.create(\n`;
    content += `            ${className}.create(data)\n`;
    content += `        );\n`;
    content += `        return ${className}ResponseDto.fromEntity(${entityName});\n`;
    content += `    }\n\n`;
    
    // GET ALL METHOD
    content += `    async getAll${className}s(): Promise<${className}ResponseDto[]> {\n`;
    content += `        const ${entityName}s = await this.${entityName}Repository.findAll();\n`;
    content += `        return ${entityName}s.map(${className}ResponseDto.fromEntity);\n`;
    content += `    }\n\n`;
    
    // GET BY ID METHOD
    content += `    async get${className}ById(${idField}: string): Promise<${className}ResponseDto> {\n`;
    content += `        const ${entityName} = await this.${entityName}Repository.findById(${idField});\n`;
    content += `        if (!${entityName}) {\n`;
    content += `            throw new ${className}NotFound(${idField});\n`;
    content += `        }\n`;
    content += `        return ${className}ResponseDto.fromEntity(${entityName});\n`;
    content += `    }\n\n`;
    
    // UPDATE METHOD
    content += `    async update${className}(${idField}: string, data: Update${className}Dto): Promise<${className}ResponseDto> {\n`;
    content += `        const existing = await this.${entityName}Repository.findById(${idField});\n`;
    content += `        if (!existing) {\n`;
    content += `            throw new ${className}NotFound(${idField});\n`;
    content += `        }\n\n`;
    uniqueFields.forEach(field => {
        content += `        if (data.${field.name} != null && data.${field.name} !== existing.${field.name}) {\n`;
        content += `            const ${field.name}Exists = await this.${entityName}Repository.findBy${capitalize(field.name)}(data.${field.name});\n`;
        content += `            if (${field.name}Exists) {\n`;
        content += `                throw new ${className}${capitalize(field.name)}AlreadyExists(data.${field.name});\n`;
        content += `            }\n`;
        content += `        }\n\n`;
    });
    content += `        const updated = await this.${entityName}Repository.update(${idField}, data);\n`;
    content += `        return ${className}ResponseDto.fromEntity(updated);\n`;
    content += `    }\n\n`;
    
    // DELETE METHOD
    content += `    async delete${className}(${idField}: string): Promise<void> {\n`;
    content += `        const exists = await this.${entityName}Repository.findById(${idField});\n`;
    content += `        if (!exists) {\n`;
    content += `            throw new ${className}NotFound(${idField});\n`;
    content += `        }\n`;
    content += `        await this.${entityName}Repository.delete(${idField});\n`;
    content += `    }\n`;
    content += `}\n`;
    
    fs.writeFileSync(servicePath, content);
}

module.exports = {
    generateServiceFiles
};