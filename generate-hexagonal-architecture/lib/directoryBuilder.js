const fs = require('fs');
const path = require('path');
const { BASE_DIR, STRUCTURE_TEMPLATE, BASE_DIR_MODULES } = require('./config');

function createDirectoryStructure(entityName) {
    const structure = STRUCTURE_TEMPLATE(entityName);
    const entityPath = path.join(BASE_DIR_MODULES, entityName);
    
    if (!fs.existsSync(entityPath)) {
        fs.mkdirSync(entityPath, { recursive: true });
    }
    
    _createStructure(entityPath, structure[entityName]);
}

function _createStructure(basePath, structure) {
    for (const [key, value] of Object.entries(structure)) {
        const currentPath = path.join(basePath, key);
        
        if (Array.isArray(value)) {
            const dirPath = path.dirname(path.join(basePath, key, value[0]));
            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
                console.log(`Directorio creado: ${dirPath}`);
            }
            value.forEach(file => {
                const filePath = path.join(basePath, key, file);
                if (!fs.existsSync(filePath)) {
                    fs.writeFileSync(filePath, '//vacío\n');
                    console.log(`Archivo creado: ${filePath}`);
                }
            });
        } else if (typeof value === 'object') {
            if (!fs.existsSync(currentPath)) {
                fs.mkdirSync(currentPath, { recursive: true });
                console.log(`Directorio creado: ${currentPath}`);
            }
            _createStructure(currentPath, value);
        }
    }
}

module.exports = {
    createDirectoryStructure
};