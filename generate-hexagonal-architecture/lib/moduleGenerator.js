const fs = require('fs');
const path = require('path');
const { BASE_DIR, BASE_DIR_MODULES } = require('./config');
const { capitalize } = require('./utils');

function generateModuleFile(model) {
    const entityName = model.name.toLowerCase();
    const className = capitalize(entityName);
    const modulePath = path.join(BASE_DIR_MODULES, entityName, 'infrastructure', `${entityName}.module.ts`);
    
    let content = `import { Module } from '@nestjs/common';\n`;
    content += `import { PrismaModule } from 'src/prisma/prisma.module';\n`;
    content += `import { ${className}Controller } from './controllers/${entityName}.controller';\n`;
    content += `import { ${className}ServiceImpl } from '../application/services/${entityName}.service.impl';\n`;
    content += `import { Prisma${className}Repository } from './repositories/prisma/${entityName}.prisma.repository';\n`;
    content += `import { ${className}Repository } from '../domain/repositories/${entityName}.repository';\n`;
    content += `import { ${className}Service } from '../application/ports/${entityName}.service';\n\n`;
    
    content += `@Module({\n`;
    content += `    controllers: [${className}Controller],\n`;
    content += `    providers: [\n`;
    content += `        {\n`;
    content += `            provide: ${className}Service,\n`;
    content += `            useClass: ${className}ServiceImpl,\n`;
    content += `        },\n`;
    content += `        {\n`;
    content += `            provide: ${className}Repository,\n`;
    content += `            useClass: Prisma${className}Repository,\n`;
    content += `        },\n`;
    content += `    ],\n`;
    content += `    exports: [${className}Service],\n`;
    content += `    imports: [PrismaModule]\n`;
    content += `})\n`;
    content += `export class ${className}Module { }\n`;
    
    fs.writeFileSync(modulePath, content);

    updateAppModule(className);
}

function updateAppModule(moduleName) {
    const appModulePath = path.join(BASE_DIR, 'app', 'app.module.ts');
    const moduleVarName = `${moduleName}Module`;
    const modulePath = `src/modules/${moduleName.toLowerCase()}/infrastructure/${moduleName.toLowerCase()}.module`;
    
    let content = fs.readFileSync(appModulePath, 'utf-8');

    // Create a backup before modifying app.module.ts (only if not already backed up)
    const backupPath = appModulePath + '.bak';
    try {
        if (!fs.existsSync(backupPath)) {
            fs.writeFileSync(backupPath, content, 'utf-8');
        }
    } catch (err) {
        // Non-fatal, continue but warn
        console.warn('No se pudo crear backup de app.module.ts:', err.message);
    }
    
    if (content.includes(`from '${modulePath}'`) || content.includes(`from "${modulePath}"`)) {
        return;
    }
    
    const moduleDecoratorPos = content.indexOf('@Module');
    if (moduleDecoratorPos === -1) {
        throw new Error('No se encontró el decorador @Module en app.module.ts');
    }
    
    let lastImportBeforeModule = content.lastIndexOf('import', moduleDecoratorPos);
    if (lastImportBeforeModule === -1) {
        lastImportBeforeModule = 0;
    } else {
        lastImportBeforeModule = content.indexOf('\n', lastImportBeforeModule) + 1;
    }
    
    const newImport = `import { ${moduleVarName} } from '${modulePath}';\n`;
    content = content.slice(0, lastImportBeforeModule) + newImport + content.slice(lastImportBeforeModule);

    const importsRegex = /imports:\s*\[([^\]]*)\]/;
    const match = content.match(importsRegex);
    
    if (match) {
        let existingImports = match[1].trim();

        existingImports = existingImports
            .replace(/\s+/g, ' ')
            .replace(/,+/g, ',')
            .replace(/,\s*$/g, '');

        const newImports = existingImports.length > 0 
            ? `${existingImports}, ${moduleVarName}`
            : moduleVarName;

        content = content.replace(importsRegex, `imports: [${newImports}]`);

        fs.writeFileSync(appModulePath, content);
    }
}

function removeModuleFromAppModule(moduleName) {
    const appModulePath = path.join(BASE_DIR, 'app', 'app.module.ts');
    const className = capitalize(moduleName);
    const moduleVarName = `${className}Module`;
    const modulePath = `src/modules/${className.toLowerCase()}/infrastructure/${className.toLowerCase()}.module`;

    let content = fs.readFileSync(appModulePath, 'utf-8');

    // Remove the import line that matches the module path
    const importRegex = new RegExp(`import\\s*\\{\\s*${moduleVarName}\\s*\\}\\s*from\\s*['\"]${modulePath}['\"];?\\s*\\n`, 'g');
    content = content.replace(importRegex, '');

    // Remove the module from the imports array
    const importsRegex = /imports:\s*\[([^\]]*)\]/;
    const match = content.match(importsRegex);
    if (match) {
        const items = match[1]
            .split(',')
            .map(i => i.trim())
            .filter(i => i.length > 0 && i !== moduleVarName);

        const newImports = items.join(', ');
        content = content.replace(importsRegex, `imports: [${newImports}]`);
        fs.writeFileSync(appModulePath, content);
    }
}

module.exports = {
    generateModuleFile,
    removeModuleFromAppModule
};