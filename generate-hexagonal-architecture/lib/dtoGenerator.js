const fs = require('fs');
const path = require('path');
const { BASE_DIR_MODULES, DIR_MODULES } = require('./config');
const { capitalize, prismaTypeToTsType } = require('./utils');


function generateDtoFiles(model) {
    const entityName = model.name.toLowerCase();

    const nonRelationFields = model.fields.filter(field =>
        !field.isRelation && !field.type.includes('[]')
    );

    const optionalReferenceFields = model.fields.filter(field =>
        field.isRelation &&
        !field.type.includes('[]') &&
        field.type.includes('?') &&
        !field.hasRelationDecorator
    );

    generateCreateDto(entityName, nonRelationFields);
    generateResponseDto(entityName, nonRelationFields, optionalReferenceFields);
    generateUpdateDto(entityName, nonRelationFields);

    generateHttpCreateDto(entityName, nonRelationFields);
    generateHttpResponseDto(entityName, nonRelationFields, optionalReferenceFields);
    generateHttpUpdateDto(entityName, nonRelationFields);
}

function generateCreateDto(entityName, fields) {
    const dtoPath = path.join(BASE_DIR_MODULES, entityName, 'application', 'dto', `create-${entityName}.dto.ts`);
    let content = '';

    const hasDecimal = fields.some(f => f.type.includes('Decimal'));
    if (hasDecimal) {
        content += `import { Decimal } from '@prisma/client/runtime/client';\n`;
        content += `import { ToDecimal } from 'src/common/decorators/to-decimal.decorator';\n\n`;
    }

    content += `export class Create${capitalize(entityName)}Dto {\n`;

    for (const field of fields) {
        const tsType = prismaTypeToTsType(field.type);
        const isOptional = field.type.includes('?') || field.type.includes('null');
        const isIdField = field.type.includes('@id');

        if (!isIdField) {
            if (field.type.includes('Decimal')) {
                content += `  @ToDecimal()\n`;
                content += `  ${field.name}${isOptional ? '?' : ''}: Decimal;\n\n`;
            } else {
                content += `  ${field.name}${isOptional ? '?' : ''}: ${tsType}${isOptional ? ' | null' : ''};\n`;
            }
        }
    }

    content += '}\n';
    fs.writeFileSync(dtoPath, content);
}

function generateResponseDto(entityName, fields, relations) {
    const className = capitalize(entityName);
    const dtoPath = path.join(BASE_DIR_MODULES, entityName, 'application', 'dto', `${entityName}-response.dto.ts`);

    let content = `import { ${className} } from '${DIR_MODULES}/${entityName}/domain/entities/${entityName}.entity';\n`;

    const hasDecimal = fields.some(f => f.type.includes('Decimal'));
    if (hasDecimal) {
        content += `import { Decimal } from '@prisma/client/runtime/client';\n`;
        content += `import { ToDecimal } from 'src/common/decorators/to-decimal.decorator';\n`;
        content += `import { toStrictDecimal, toDecimal } from 'src/common/utils/decimal.utils';\n`;
    }

    relations.forEach(relation => {
        const relationName = relation.name;
        content += `import { ${capitalize(relationName)}ResponseDto } from '${DIR_MODULES}/${relationName}/application/dto/${relationName}-response.dto';\n`;
    });

    content += `\nexport class ${className}ResponseDto {\n`;

    for (const field of fields) {
        const tsType = prismaTypeToTsType(field.type);
        const isOptional = field.type.includes('?') || field.type.includes('null');

        if (field.type.includes('Decimal')) {
            content += `    @ToDecimal()\n`;
            content += `    ${field.name}${isOptional ? '?' : ''}: ${isOptional ? 'Decimal | null' : 'Decimal'};\n\n`;
        } else {
            content += `    ${field.name}${isOptional ? '?' : ''}: ${tsType}${isOptional ? ' | null' : ''};\n`;
        }
    }

    for (const relation of relations) {
        const relationName = relation.name;
        const relationClassName = capitalize(relationName);
        content += `    ${relationName}?: ${relationClassName}ResponseDto | null;\n`;
    }

    content += '\n';
    content += `    static fromEntity(${entityName}: ${className}): ${className}ResponseDto {\n`;
    content += `        const dto = new ${className}ResponseDto();\n`;

    for (const field of fields) {
        if (field.type.includes('Decimal')) {
            const isOptional = field.type.includes('?') || field.type.includes('null');
            const decimalFn = isOptional ? 'toDecimal' : 'toStrictDecimal';
            content += `        dto.${field.name} = ${decimalFn}(${entityName}.${field.name} as Decimal);\n`;
        } else {
            content += `        dto.${field.name} = ${entityName}.${field.name};\n`;
        }
    }

    for (const relation of relations) {
        const relationName = relation.name;
        const relationClassName = capitalize(relationName);
        content += `        dto.${relationName} = ${entityName}.${relationName} as ${relationClassName}ResponseDto | null;\n`;
    }

    content += `        return dto;\n`;
    content += `    }\n`;
    content += '}\n';

    fs.writeFileSync(dtoPath, content);
}

function generateUpdateDto(entityName, fields) {
    const dtoPath = path.join(BASE_DIR_MODULES, entityName, 'application', 'dto', `update-${entityName}.dto.ts`);

    let content = `import { PartialType } from "@nestjs/swagger";\n`;
    content += `import { Create${capitalize(entityName)}Dto } from "./create-${entityName}.dto";\n\n`;
    content += `export class Update${capitalize(entityName)}Dto extends PartialType(Create${capitalize(entityName)}Dto) {}\n`;

    fs.writeFileSync(dtoPath, content);
}

function generateHttpCreateDto(entityName, fields) {
    const dtoPath = path.join(BASE_DIR_MODULES, entityName, 'infrastructure', 'http', 'dtos', `create-${entityName}.http-dto.ts`);
    const className = `Create${capitalize(entityName)}HttpDto`;

    let content = `import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';\n`;
    content += `import { ${getValidatorsImports(fields, true)} } from 'class-validator';\n`;

    const hasDecimal = fields.some(f => f.type.includes('Decimal'));
    if (hasDecimal) {
        content += `import { Decimal } from '@prisma/client/runtime/client';\n`;
        content += `import { ToDecimal } from 'src/common/decorators/to-decimal.decorator';\n`;
        content += `import { IsDecimal } from 'class-validator';\n\n`;
    } else {
        content += '\n';
    }

    content += `export class ${className} {\n`;

    for (const field of fields) {
        const tsType = prismaTypeToTsType(field.type);
        const isOptional = field.type.includes('?') || field.type.includes('null');
        const isIdField = field.type.includes('@id');

        if (!isIdField) {
            const decorators = generateFieldDecorators(field, isOptional, true, entityName);
            content += decorators;

            if (field.type.includes('Decimal')) {
                content += `    @ToDecimal()\n`;
                content += `    @IsDecimal({ decimal_digits: '2' })\n`;
                content += `    ${field.name}${isOptional ? '?' : ''}: Decimal;\n\n`;
            } else {
                content += `    ${field.name}${isOptional ? '?' : ''}: ${tsType}${isOptional ? ' | null' : ''};\n\n`;
            }
        }
    }

    content += '}\n';
    fs.writeFileSync(dtoPath, content);
}

function generateHttpResponseDto(entityName, fields, relations) {
    const className = `${capitalize(entityName)}ResponseHttpDto`;
    const dtoPath = path.join(BASE_DIR_MODULES, entityName, 'infrastructure', 'http', 'dtos', `${entityName}-response.http-dto.ts`);

    let content = `import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';\n`;
    content += `import { ${capitalize(entityName)} } from '${DIR_MODULES}/${entityName}/domain/entities/${entityName}.entity';\n`;

    const hasDecimal = fields.some(f => f.type.includes('Decimal'));
    if (hasDecimal) {
        content += `import { Decimal } from '@prisma/client/runtime/client';\n`;
        content += `import { ToDecimal } from 'src/common/decorators/to-decimal.decorator';\n`;
        content += `import { toStrictDecimal, toDecimal } from 'src/common/utils/decimal.utils';\n`;
    }

    relations.forEach(relation => {
        const relationName = relation.name;
        content += `import { ${capitalize(relationName)}ResponseHttpDto } from '${DIR_MODULES}/${relationName}/infrastructure/http/dtos/${relationName}-response.http-dto';\n`;
    });

    content += `\nexport class ${className} {\n`;

    for (const field of fields) {
        const tsType = prismaTypeToTsType(field.type);
        const isOptional = field.type.includes('?') || field.type.includes('null');

        const decorators = generateFieldDecorators(field, isOptional, false, entityName);
        content += decorators;

        if (field.type.includes('Decimal')) {
            const decimalFn = isOptional ? 'toDecimal' : 'toStrictDecimal';
            content += `    @ToDecimal()\n`;
            content += `    ${field.name}${isOptional ? '?' : ''}: ${isOptional ? 'Decimal | null' : 'Decimal'};\n\n`;
        } else {
            content += `    ${field.name}${isOptional ? '?' : ''}: ${tsType}${isOptional ? ' | null' : ''};\n\n`;
        }
    }

    for (const relation of relations) {
        const relationName = relation.name;
        const relationClassName = capitalize(relationName);
        content += `    @ApiPropertyOptional()\n`;
        content += `    ${relationName}?: ${relationClassName}ResponseHttpDto | null;\n\n`;
    }

    content += `    static fromEntity(${entityName}: ${capitalize(entityName)}): ${className} {\n`;
    content += `        const dto = new ${className}();\n`;

    for (const field of fields) {
        if (field.type.includes('Decimal')) {
            const isOptional = field.type.includes('?') || field.type.includes('null');
            const decimalFn = isOptional ? 'toDecimal' : 'toStrictDecimal';
            content += `        dto.${field.name} = ${decimalFn}(${entityName}.${field.name} as Decimal);\n`;
        } else {
            content += `        dto.${field.name} = ${entityName}.${field.name};\n`;
        }
    }

    for (const relation of relations) {
        const relationName = relation.name;
        const relationClassName = capitalize(relationName);
        content += `        dto.${relationName} = ${entityName}.${relationName} as ${relationClassName}ResponseHttpDto | null;\n`;
    }

    content += `        return dto;\n`;
    content += `    }\n`;
    content += '}\n';

    fs.writeFileSync(dtoPath, content);
}

function generateHttpUpdateDto(entityName, fields) {
    const className = `Update${capitalize(entityName)}HttpDto`;
    const dtoPath = path.join(BASE_DIR_MODULES, entityName, 'infrastructure', 'http', 'dtos', `update-${entityName}.http-dto.ts`);

    let content = `import { PartialType } from '@nestjs/swagger';\n`;
    content += `import { Create${capitalize(entityName)}HttpDto } from './create-${entityName}.http-dto';\n\n`;
    content += `export class ${className} extends PartialType(Create${capitalize(entityName)}HttpDto) {}\n`;

    fs.writeFileSync(dtoPath, content);
}

function getValidatorsImports(fields, includeIsOptional = false) {
    const validators = new Set(['IsOptional']);

    fields.forEach(field => {
        const type = field.type.toLowerCase();

        if (type.includes('string')) {
            validators.add('IsString');
            if (field.type.includes('@db.varchar') || field.type.includes('@db.text')) {
                const length = field.type.match(/@db\.varchar\((\d+)\)/);
                if (length) validators.add(`MaxLength`);
            }
            if (field.name.includes('email')) {
                validators.add('IsEmail');
            }
        } else if (type.includes('int') || type.includes('float') || type.includes('decimal')) {
            validators.add('IsNumber');
        } else if (type.includes('boolean')) {
            validators.add('IsBoolean');
        } else if (type.includes('datetime')) {
            validators.add('IsDateString');
        } else if (type.includes('uuid')) {
            validators.add('IsUUID');
        } else if (type.includes('decimal')) {
            validators.add('IsDecimal');
        }
    });

    return Array.from(validators).join(', ');
}

function generateFieldDecorators(field, isOptional, forValidation = true, entityName) {
    let decorators = '';
    const type = field.type.toLowerCase();

    const decorator = isOptional ? 'ApiPropertyOptional' : 'ApiProperty';
    decorators += `    @${decorator}({\n`;
    decorators += `        example: ${getExampleValue(field)},\n`;
    decorators += `        description: '${getFieldDescription(field, entityName)}',\n`;

    if (isOptional) {
        decorators += `        required: false,\n`;
    }

    if (type.includes('@db.varchar')) {
        const length = field.type.match(/@db\.varchar\((\d+)\)/);
        if (length) decorators += `        maxLength: ${length[1]},\n`;
    }

    decorators += `    })\n`;

    if (!forValidation) return decorators;

    if (type.includes('string')) {
        decorators += `    @IsString()\n`;
        if (type.includes('@db.varchar')) {
            const length = field.type.match(/@db\.varchar\((\d+)\)/);
            if (length) decorators += `    @MaxLength(${length[1]})\n`;
        }
        if (field.name.includes('email')) {
            decorators += `    @IsEmail()\n`;
        }
    } else if (type.includes('int') || type.includes('float') || type.includes('decimal')) {
        decorators += `    @IsNumber()\n`;
    } else if (type.includes('boolean')) {
        decorators += `    @IsBoolean()\n`;
    } else if (type.includes('datetime')) {
        decorators += `    @IsDateString()\n`;
    } else if (type.includes('uuid')) {
        decorators += `    @IsUUID()\n`;
    } else if (type.includes('decimal')) {
        decorators += `    @IsDecimal({ decimal_digits: '2' })\n`;
    }

    if (isOptional && forValidation) {
        decorators += `    @IsOptional()\n`;
    }

    return decorators;
}

function getFieldDescription(field, entityName) {
    const name = field.name;
    const className = entityName ? capitalize(entityName) : 'Resource';

    // Identifier fields
    if (field.type.includes('@id') || name === 'id' || name.endsWith('_id')) {
        return `Unique identifier of the ${className}.`;
    }

    const lower = name.toLowerCase();
    if (lower.includes('name')) return `Name of the ${className}.`;
    if (lower.includes('email')) return `Email address of the ${className}.`;
    if (lower.includes('description') || lower.includes('descripcion')) return `Description of the ${className}.`;
    if (field.type.toLowerCase().includes('datetime')) return `${name} date/time for the ${className}.`;

    return `Field ${name} of ${className}.`;
}

function getExampleValue(field) {
    const type = field.type.toLowerCase();

    if (type.includes('string')) {
        if (field.name.includes('email')) return "'example@email.com'";
        if (field.name.includes('name')) return "'Example Name'";
        return "'example-string'";
    } else if (type.includes('int') || type.includes('float') || type.includes('decimal')) {
        return "100";
    } else if (type.includes('boolean')) {
        return "true";
    } else if (type.includes('datetime')) {
        return "'2023-01-01T00:00:00.000Z'";
    } else if (type.includes('uuid') || type.includes('@id')) {
        return "'550e8400-e29b-41d4-a716-446655440000'";
    }

    return "null";
}

module.exports = {
    generateDtoFiles
};
