const fs = require('fs');
const path = require('path');
const readline = require('readline');

const PRISMA_SCHEMA_PATH = './prisma/schema.prisma';
const BASE_DIR = './src';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {
    try {
        console.log('Generador de estructura desde Prisma');
        console.log('-----------------------------------');

        const schemaContent = fs.readFileSync(PRISMA_SCHEMA_PATH, 'utf-8');
        const models = parsePrismaModels(schemaContent);

        console.log('\nModelos encontrados en schema.prisma:');
        models.forEach((model, index) => {
            console.log(`${index + 1}. ${model.name}`);
        });

        rl.question('\n¿Qué modelo deseas generar? (número o nombre, "all" para todos): ', async (answer) => {
            let selectedModels = [];

            if (answer.toLowerCase() === 'all') {
                selectedModels = models;
            } else if (!isNaN(answer)) {
                const index = parseInt(answer) - 1;
                if (index >= 0 && index < models.length) {
                    selectedModels = [models[index]];
                } else {
                    console.log('Número inválido');
                    rl.close();
                    return;
                }
            } else {
                const model = models.find(m => m.name.toLowerCase() === answer.toLowerCase());
                if (model) {
                    selectedModels = [model];
                } else {
                    console.log('Modelo no encontrado');
                    rl.close();
                    return;
                }
            }

            for (const model of selectedModels) {
                await generateStructureForModel(model);
            }

            rl.close();
            console.log('\nProceso completado!');
        });

    } catch (error) {
        console.error('Error:', error.message);
        rl.close();
    }
}

function parsePrismaModels(schemaContent) {
    const modelRegex = /model\s+(\w+)\s*{([^}]+)}/g;
    const models = [];
    let match;

    while ((match = modelRegex.exec(schemaContent)) !== null) {
        const modelName = match[1];
        const modelContent = match[2];

        const fields = [];
        const fieldLines = modelContent.split('\n');

        for (const line of fieldLines) {
            const trimmedLine = line.trim();
            if (trimmedLine && !trimmedLine.startsWith('@@') && !trimmedLine.startsWith('//')) {
                const fieldParts = trimmedLine.split(/\s+/);
                if (fieldParts.length >= 2) {
                    const fieldName = fieldParts[0];
                    const fieldType = fieldParts.slice(1).join(' ');
                    
                    const isRelationField = line.includes('@relation') || 
                                          fieldType.includes('[]') || 
                                          (fieldType.endsWith('?') && fieldType.split('?')[0].trim() === modelName);
                    
                    fields.push({
                        name: fieldName,
                        type: fieldType,
                        isRelation: isRelationField
                    });
                }
            }
        }

        models.push({
            name: modelName,
            fields: fields,
            content: modelContent
        });
    }

    return models;
}

async function generateStructureForModel(model) {
    const entityName = model.name.toLowerCase();
    console.log(`\nGenerando estructura para: ${entityName}`);

    const structure = {
        [entityName]: {
            'application': {
                'dto': [
                    `create-${entityName}.dto.ts`,
                    `${entityName}-response.dto.ts`,
                    `update-${entityName}.dto.ts`
                ],
                'ports': [
                    `${entityName}.service.ts`
                ],
                'services': [
                    `${entityName}.service.impl.ts`
                ]
            },
            'domain': {
                'entities': [
                    `${entityName}.entity.ts`
                ],
                'exceptions': [
                    `${entityName}.exceptions.ts`
                ],
                'repositories': [
                    `${entityName}.repository.ts`
                ]
            },
            'infrastructure': {
                '': [
                    `${entityName}.module.ts`
                ],
                'controllers': [
                    `${entityName}s.controller.ts`
                ],
                'http/dtos': [
                    `create-${entityName}.http-dto.ts`,
                    `${entityName}-response.http-dto.ts`,
                    `update-${entityName}.http-dto.ts`
                ],
                'repositories/prisma': [
                    `${entityName}.prisma.repository.ts`
                ]
            }
        }
    };

    createDirectoryStructure(BASE_DIR, structure);

    generateEntityFile(model);
    generateDtoFiles(model);

    console.log(`Estructura para ${entityName} creada en ${BASE_DIR}/${entityName}/`);
}

function createDirectoryStructure(basePath, structure) {
    for (const [dir, content] of Object.entries(structure)) {
        const currentPath = path.join(basePath, dir);

        if (dir !== '') {
            if (!fs.existsSync(currentPath)) {
                fs.mkdirSync(currentPath, { recursive: true });
            }
        }

        if (Array.isArray(content)) {
            for (const file of content) {
                const filePath = path.join(currentPath, file);
                if (!fs.existsSync(filePath)) {
                    fs.writeFileSync(filePath, '');
                }
            }
        } else if (typeof content === 'object') {
            createDirectoryStructure(currentPath, content);
        }
    }
}

function generateEntityFile(model) {
    const entityName = model.name;
    const fileName = `${entityName.toLowerCase()}.entity.ts`;
    const filePath = path.join(BASE_DIR, entityName.toLowerCase(), 'domain', 'entities', fileName);

    const idField = model.fields.find(f => f.type.includes('@id'));
    const hasUuidId = idField && !idField.type.includes('Int') && !idField.type.includes('Autoincrement');

    const nonRelationFields = model.fields.filter(field => !field.isRelation);

    let entityContent = '';
    if (hasUuidId) {
        entityContent += `import { v4 as uuidv4 } from 'uuid';\n\n`;
    }
    
    entityContent += `export class ${entityName} {\n`;
    entityContent += `    constructor(\n`;

    const requiredFields = [];
    const optionalFields = [];

    for (const field of nonRelationFields) {
        const isOptional = field.type.includes('?') || field.type.includes('null');
        if (isOptional) {
            optionalFields.push(field);
        } else {
            requiredFields.push(field);
        }
    }

    for (const field of requiredFields) {
        const tsType = prismaTypeToTsType(field.type);
        
        if (field === idField) {
            entityContent += `        public readonly ${field.name}: string,\n`;
        } else {
            entityContent += `        public ${field.name}: ${tsType},\n`;
        }
    }

    for (const field of optionalFields) {
        const tsType = prismaTypeToTsType(field.type);
        entityContent += `        public ${field.name}?: ${tsType} | null,\n`;
    }

    entityContent += `    ) { }\n\n`;

    entityContent += `    static create(props: {\n`;
    
    for (const field of requiredFields) {
        const tsType = prismaTypeToTsType(field.type);
        if (field === idField && hasUuidId) {
            entityContent += `        ${field.name}?: string;\n`;
        } else {
            entityContent += `        ${field.name}: ${tsType};\n`;
        }
    }

    for (const field of optionalFields) {
        const tsType = prismaTypeToTsType(field.type);
        entityContent += `        ${field.name}?: ${tsType} | null;\n`;
    }

    entityContent += `    }): ${entityName} {\n`;

    entityContent += `        const { \n`;
    
    for (const field of requiredFields) {
        if (field === idField && hasUuidId) {
            entityContent += `            ${field.name} = uuidv4(),\n`;
        } else {
            entityContent += `            ${field.name},\n`;
        }
    }

    for (const field of optionalFields) {
        entityContent += `            ${field.name} = null,\n`;
    }

    entityContent += `        } = props;\n\n`;
    
    entityContent += `        return new ${entityName}(\n`;
    
    for (const field of [...requiredFields, ...optionalFields]) {
        entityContent += `            ${field.name},\n`;
    }
    
    entityContent += `        );\n`;
    entityContent += `    }\n`;
    entityContent += `}\n`;

    fs.writeFileSync(filePath, entityContent);
}

function generateDtoFiles(model) {
    const entityName = model.name.toLowerCase();

    const nonRelationFields = model.fields.filter(field => !field.isRelation);

    const createDtoPath = path.join(BASE_DIR, entityName, 'application', 'dto', `create-${entityName}.dto.ts`);
    let createDtoContent = `export class Create${capitalize(entityName)}Dto {\n`;

    const responseDtoPath = path.join(BASE_DIR, entityName, 'application', 'dto', `${entityName}-response.dto.ts`);
    let responseDtoContent = `export class ${capitalize(entityName)}ResponseDto {\n`;

    const updateDtoPath = path.join(BASE_DIR, entityName, 'application', 'dto', `update-${entityName}.dto.ts`);
    let updateDtoContent = `export class Update${capitalize(entityName)}Dto {\n`;

    for (const field of nonRelationFields) {
        const tsType = prismaTypeToTsType(field.type);
        const isOptional = field.type.includes('?') || field.type.includes('null');
        const isIdField = field.type.includes('@id');

        // Todos los campos para Create DTO (excepto autogenerados)
        if (!isIdField && !field.type.includes('@default')) {
            createDtoContent += `  ${field.name}${isOptional ? '?' : ''}: ${tsType}${isOptional ? ' | null' : ''};\n`;
        }

        responseDtoContent += `  ${field.name}: ${tsType}${isOptional ? ' | null' : ''};\n`;

        if (!isIdField && isOptional) {
            updateDtoContent += `  ${field.name}?: ${tsType} | null;\n`;
        } else if (!isIdField) {
            updateDtoContent += `  ${field.name}?: ${tsType};\n`;
        }
    }

    createDtoContent += '}\n';
    responseDtoContent += '}\n';
    updateDtoContent += '}\n';

    fs.writeFileSync(createDtoPath, createDtoContent);
    fs.writeFileSync(responseDtoPath, responseDtoContent);
    fs.writeFileSync(updateDtoPath, updateDtoContent);
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function prismaTypeToTsType(prismaType) {
    const type = prismaType.split('?')[0].split('@')[0].trim();

    const typeMap = {
        'String': 'string',
        'Boolean': 'boolean',
        'Int': 'number',
        'Float': 'number',
        'Decimal': 'number',
        'DateTime': 'Date',
        'Json': 'any',
        'BigInt': 'number'
    };

    return typeMap[type] || 'any';
}

main();