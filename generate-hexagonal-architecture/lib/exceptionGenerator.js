// lib/exceptionGenerator.js
const fs = require('fs');
const path = require('path');
const { BASE_DIR_MODULES } = require('./config');
const { capitalize } = require('./utils');

function generateExceptionFile(model) {
    const entityName = model.name.toLowerCase();
    const className = capitalize(entityName);
    const exceptionPath = path.join(BASE_DIR_MODULES, entityName, 'domain', 'exceptions', `${entityName}.exceptions.ts`);
    
    const idField = model.fields.find(f => f.type.includes('@id'))?.name || 'id';
    const uniqueFields = model.fields.filter(f => 
        f.type.includes('@unique')
    );

    let content = ``;

    content += `export class ${className}NotFound extends Error {\n`;
    content += `    constructor(${idField}: string) {\n`;
    content += `        super(\`${className} with ${idField} ${'${' + idField + '}'} was not found.\`);\n`;
    content += `        this.name = '${className}NotFound';\n`;
    content += `    }\n`;
    content += `}\n\n`;

    uniqueFields.forEach(field => {
        const fieldName = field.name;
        content += `export class ${className}${capitalize(fieldName)}AlreadyExists extends Error {\n`;
        content += `    constructor(${fieldName}: string) {\n`;
        content += `        super(\`${className} with ${fieldName} ${'${' + fieldName + '}'} already exists.\`);\n`;
        content += `        this.name = '${className}${capitalize(fieldName)}AlreadyExists';\n`;
        content += `    }\n`;
        content += `}\n\n`;
    });

    fs.writeFileSync(exceptionPath, content);
    console.log(`Archivo de excepciones generado: ${exceptionPath}`);
}

module.exports = {
    generateExceptionFile
};

function generateExceptionFile(model) {
    const entityName = model.name.toLowerCase();
    const className = capitalize(entityName);
    const exceptionPath = path.join(BASE_DIR_MODULES, entityName, 'domain', 'exceptions', `${entityName}.exceptions.ts`);
    
    const idField = model.fields.find(f => f.type.includes('@id'))?.name || 'id';
    const uniqueFields = model.fields.filter(f => 
        f.type.includes('@unique')
    );

    let content = `import { HttpException, HttpStatus } from '@nestjs/common';\n\n`;

    content += `export class ${className}NotFound extends HttpException {\n`;
    content += `    constructor(${idField}: string) {\n`;
    content += `        super(\`${className} with ${idField} \${${idField}} not found\`, HttpStatus.NOT_FOUND);\n`;
    content += `        this.name = '${className}NotFound';\n`;
    content += `    }\n`;
    content += `}\n\n`;

    uniqueFields.forEach(field => {
        const fieldName = field.name;
        content += `export class ${className}${capitalize(fieldName)}AlreadyExists extends HttpException {\n`;
        content += `    constructor(${fieldName}: string) {\n`;
        content += `        super(\`${className} with ${fieldName} \${${fieldName}} already exists\`, HttpStatus.CONFLICT);\n`;
        content += `        this.name = '${className}${capitalize(fieldName)}AlreadyExists';\n`;
        content += `    }\n`;
        content += `}\n\n`;
    });

    fs.writeFileSync(exceptionPath, content);
    console.log(`Archivo de excepciones generado: ${exceptionPath}`);
}

module.exports = {
    generateExceptionFile
};