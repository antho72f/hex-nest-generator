const fs = require('fs');
const path = require('path');
const { BASE_DIR_MODULES } = require('./config');
const { capitalize, prismaTypeToTsType } = require('./utils');

function generateEntityFile(model) {
    const entityName = capitalize(model.name);
    const fileName = `${model.name.toLowerCase()}.entity.ts`;
    const filePath = path.join(BASE_DIR_MODULES, model.name.toLowerCase(), 'domain', 'entities', fileName);

    const idField = model.fields.find(f => f.type.includes('@id'));
    const hasUuidId = idField && !idField.type.includes('Int') && !idField.type.includes('Autoincrement');
    
    const fields = model.fields.filter(field => {
        if (field.isRelation) {
            return !field.type.includes('[]') && !field.type.includes('@relation');
        }
        return true;
    });

    const nonRelationFields = fields.filter(field => !field.isRelation);
    const relationFields = fields.filter(field => field.isRelation);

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

    for (const field of relationFields) {
        optionalFields.push(field);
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
        const isRelation = field.isRelation;
        const tsType = isRelation ? 'unknown' : prismaTypeToTsType(field.type);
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
        const isRelation = field.isRelation;
        const tsType = isRelation ? 'unknown' : prismaTypeToTsType(field.type);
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

    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }

    fs.writeFileSync(filePath, entityContent);
}

module.exports = {
    generateEntityFile
};