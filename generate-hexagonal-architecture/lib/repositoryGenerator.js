const fs = require('fs');
const path = require('path');
const { BASE_DIR_MODULES } = require('./config');
const { capitalize } = require('./utils');

function generateRepositoryFiles(model) {
    const entityName = model.name.toLowerCase();
    const className = capitalize(entityName);
    const idField = model.fields.find(f => f.type.includes('@id'))?.name || 'id';
    const uniqueFields = model.fields.filter(f => f.type.includes('@unique'));
    
    generateRepositoryInterface(entityName, className, idField, uniqueFields);
    generatePrismaRepository(entityName, className, idField, uniqueFields, model.fields);
}

function generateRepositoryInterface(entityName, className, idField, uniqueFields) {
    const repoInterfacePath = path.join(BASE_DIR_MODULES, entityName, 'domain', 'repositories', `${entityName}.repository.ts`);
    
    let content = `import { ${className} } from "../entities/${entityName}.entity";\n\n`;
    content += `export abstract class ${className}Repository {\n`;
    content += `    abstract create(entity: ${className}): Promise<${className}>;\n`;
    content += `    abstract findAll(): Promise<${className}[]>;\n`;
    content += `    abstract findById(id: string): Promise<${className} | null>;\n`;
    
    uniqueFields.forEach(field => {
        const fieldName = capitalize(field.name);
        content += `    abstract findBy${fieldName}(${field.name}: ${getFieldType(field)}): Promise<${className} | null>;\n`;
    });
    
    content += `    abstract update(id: string, entity: Partial<${className}>): Promise<${className}>;\n`;
    content += `    abstract delete(id: string): Promise<void>;\n`;
    content += `}\n`;
    
    fs.writeFileSync(repoInterfacePath, content);
}

function generatePrismaRepository(entityName, className, idField, uniqueFields, allFields) {
    const prismaRepoPath = path.join(BASE_DIR_MODULES, entityName, 'infrastructure', 'repositories', 'prisma', `${entityName}.prisma.repository.ts`);
    
    const nonRelationFields = allFields.filter(f => !f.isRelation);
    const hasDecimalFields = nonRelationFields.some(f => f.type.toLowerCase().includes('decimal'));
    
    let content = `import { Injectable } from '@nestjs/common';\n`;
    content += `import { PrismaService } from 'src/prisma/prisma.service';\n`;
    content += `import { ${className} } from '../../../domain/entities/${entityName}.entity';\n`;
    content += `import { ${className}Repository } from '../../../domain/repositories/${entityName}.repository';\n`;
    if (hasDecimalFields) {
        content += `import { toDecimal, toStrictDecimal } from 'src/common/utils/decimal.utils';\n`;
        content += `import { Decimal } from '@prisma/client/runtime/client';\n\n`;
    } else {
        content += `\n`;
    }
    
    content += `@Injectable()\n`;
    content += `export class Prisma${className}Repository implements ${className}Repository {\n\n`;
    content += `    constructor(private readonly prisma: PrismaService) { }\n\n`;
    
    // CREATE
    content += `    async create(entity: ${className}): Promise<${className}> {\n`;
    content += `        const created = await this.prisma.${entityName}.create({\n`;
    content += `            data: {\n`;
    nonRelationFields.forEach(field => {
        if (field.type.toLowerCase().includes('decimal')) {
            const isOptional = field.type.includes('?');
            const converter = isOptional ? 'toDecimal' : 'toStrictDecimal';
            content += `                ${field.name}: ${converter}(entity.${field.name} as Decimal),\n`;
        } else {
            content += `                ${field.name}: entity.${field.name},\n`;
        }
    });
    content += `            },\n`;
    content += `        });\n`;
    content += `        return ${className}.create(created);\n`;
    content += `    }\n\n`;
    
    // FIND ALL
    content += `    async findAll(): Promise<${className}[]> {\n`;
    content += `        const records = await this.prisma.${entityName}.findMany();\n`;
    content += `        return records.map(record => ${className}.create(record));\n`;
    content += `    }\n\n`;
    
    // FIND BY ID
    content += `    async findById(id: string): Promise<${className} | null> {\n`;
    content += `        const record = await this.prisma.${entityName}.findUnique({\n`;
    content += `            where: { ${idField}: id },\n`;
    content += `        });\n`;
    content += `        if (!record) return null;\n`;
    content += `        return ${className}.create(record);\n`;
    content += `    }\n\n`;
    
    // FIND BY UNIQUE FIELDS
    uniqueFields.forEach(field => {
        const fieldName = capitalize(field.name);
        content += `    async findBy${fieldName}(${field.name}: ${getFieldType(field)}): Promise<${className} | null> {\n`;
        content += `        const record = await this.prisma.${entityName}.findUnique({\n`;
        content += `            where: { ${field.name}: ${field.name} },\n`;
        content += `        });\n`;
        content += `        if (!record) return null;\n`;
        content += `        return ${className}.create(record);\n`;
        content += `    }\n\n`;
    });
    
    // UPDATE
    content += `    async update(id: string, entity: Partial<${className}>): Promise<${className}> {\n`;
    content += `        const updated = await this.prisma.${entityName}.update({\n`;
    content += `            where: { ${idField}: id },\n`;
    content += `            data: {\n`;
    nonRelationFields
        .filter(f => f.name !== idField)
        .forEach(field => {
            if (field.type.toLowerCase().includes('decimal')) {
                const isOptional = field.type.includes('?');
                const converter = isOptional ? 'toDecimal' : 'toStrictDecimal';
                content += `                ${field.name}: entity.${field.name} !== undefined ? ${converter}(entity.${field.name} as Decimal) : undefined,\n`;
            } else {
                content += `                ${field.name}: entity.${field.name},\n`;
            }
        });
    content += `            },\n`;
    content += `        });\n`;
    content += `        return ${className}.create(updated);\n`;
    content += `    }\n\n`;
    
    // DELETE
    content += `    async delete(id: string): Promise<void> {\n`;
    content += `        await this.prisma.${entityName}.delete({\n`;
    content += `            where: { ${idField}: id },\n`;
    content += `        });\n`;
    content += `    }\n`;
    content += `}\n`;
    
    fs.writeFileSync(prismaRepoPath, content);
}

function getFieldType(field) {
    const type = field.type.toLowerCase();
    if (type.includes('string')) return 'string';
    if (type.includes('int') || type.includes('float')) return 'number';
    if (type.includes('decimal')) return 'unknown';
    if (type.includes('boolean')) return 'boolean';
    if (type.includes('datetime')) return 'Date';
    return 'unknown';
}

module.exports = {
    generateRepositoryFiles
};