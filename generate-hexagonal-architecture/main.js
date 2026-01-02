const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { parsePrismaModels } = require('./lib/modelParser');
const { createDirectoryStructure } = require('./lib/directoryBuilder');
const { generateEntityFile } = require('./lib/entityGenerator');
const { generateDtoFiles } = require('./lib/dtoGenerator');
const { generateServiceFiles } = require('./lib/serviceGenerator');
const { generateRepositoryFiles } = require('./lib/repositoryGenerator');
const { generateControllerFile } = require('./lib/controllerGenerator');
const { generateModuleFile, removeModuleFromAppModule } = require('./lib/moduleGenerator');
const { generateExceptionFile } = require('./lib/exceptionGenerator');
const config = require('./lib/config');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function deleteFolderRecursive(directoryPath) {
    if (fs.existsSync(directoryPath)) {
        fs.readdirSync(directoryPath).forEach((file) => {
            const curPath = path.join(directoryPath, file);
            if (fs.lstatSync(curPath).isDirectory()) {
                deleteFolderRecursive(curPath);
            } else {
                fs.unlinkSync(curPath);
                console.log(`Archivo eliminado: ${curPath}`);
            }
        });
        fs.rmdirSync(directoryPath);
        console.log(`Directorio eliminado: ${directoryPath}`);
        return true;
    }
    console.log(`El directorio no existe: ${directoryPath}`);
    return false;
}

function listGeneratedDirectories() {
    const baseDir = path.resolve(process.cwd(), 'src/modules');
    
    if (!fs.existsSync(baseDir)) {
        console.log(`ℹEl directorio base no existe: ${baseDir}`);
        return [];
    }
    
    try {
        const dirs = fs.readdirSync(baseDir)
            .filter(file => {
                const fullPath = path.join(baseDir, file);
                return fs.statSync(fullPath).isDirectory();
            })
            .map(dir => dir.toLowerCase());
        
        console.log(`Directorios encontrados: ${dirs.length > 0 ? dirs.join(', ') : 'ninguno'}`);
        return dirs;
    } catch (error) {
        console.error(' Error al leer directorios:', error);
        return [];
    }
}

async function main() {
    try {
        console.log('Generador de estructura hexagonal desde Prisma');
        console.log('--------------------------------------------');
        console.log('Opciones disponibles:');
        console.log('- generate [número|nombre|all]: Genera la estructura para el modelo especificado');
        console.log('- delete [número|nombre]: Elimina la estructura del modelo especificado');
        console.log('- delete all: Elimina todas las estructuras generadas');
        console.log('--------------------------------------------');

        const models = parsePrismaModels();

        console.log('\nModelos encontrados en schema.prisma:');
        models.forEach((model, index) => {
            console.log(`${index + 1}. ${model.name}`);
        });

        const promptText = '\nIngrese su comando (ej: "generate 1", "delete user", "delete all"): ';
        rl.setPrompt(promptText);
        rl.prompt();

        rl.on('line', async (input) => {
            const trimmed = input.trim();
            if (!trimmed) {
                console.log('Opción vacía, ingrese una opción correcta (Ctrl+C para salir).');
                rl.prompt();
                return;
            }

            const [command, ...args] = trimmed.split(/\s+/);
            const action = command.toLowerCase();
            const target = args.join(' ');

            try {
                if (action === 'generate') {
                    await handleGenerate(models, target);
                } else if (action === 'delete') {
                    await handleDelete(models, target);
                } else {
                    console.log('Opción no válida, ingrese una opción correcta (Ctrl+C para salir).');
                }
            } catch (err) {
                console.error('Error al procesar el comando:', err.message);
            } finally {
                // Keep prompting; exit only with Ctrl+C
                rl.prompt();
            }
        });

    } catch (error) {
        console.error('Error:', error.message);
        rl.close();
    }
}

async function handleGenerate(models, target) {
    if (!target) {
        console.log('Debe especificar un modelo (número, nombre) o "all" para todos');
        return;
    }

    let selectedModels = [];
    const targetLower = target.toLowerCase();

    if (targetLower === 'all') {
        selectedModels = models;
        console.log('\nGenerando todos los modelos...');
    } else if (!isNaN(target)) {
        const index = parseInt(target) - 1;
        if (index >= 0 && index < models.length) {
            selectedModels = [models[index]];
            console.log(`\nGenerando modelo #${target}...`);
        } else {
            console.log('Opción no válida, ingrese una opción correcta (Ctrl+C para salir).');
            return;
        }
    } else {
        const model = models.find(m => m.name.toLowerCase() === targetLower);
        if (model) {
            selectedModels = [model];
            console.log(`\nGenerando modelo "${target}"...`);
        } else {
            console.log('Opción no válida, ingrese una opción correcta (Ctrl+C para salir).');
            return;
        }
    }

    for (const model of selectedModels) {
        const entityName = model.name.toLowerCase();
        try {
            console.log(`\nCreando estructura para: ${entityName}`);
            createDirectoryStructure(entityName);
            generateEntityFile(model);
            generateDtoFiles(model);
            generateServiceFiles(model);
            generateRepositoryFiles(model);
            generateControllerFile(model);
            generateModuleFile(model);
            generateExceptionFile(model);

            console.log(`Estructura completada para: ${entityName}`);
        } catch (error) {
            console.error(`Error al generar estructura para ${entityName}:`, error.message);
        }
    }
    console.log('\n¡Proceso de generación completado!');
}

async function handleDelete(models, target) {
    if (!target) {
        console.log('Debe especificar un modelo (número, nombre) o "all" para todos');
        return;
    }

    const baseDir = path.resolve(process.cwd(), 'src/modules');
    console.log(`\nBuscando en directorio: ${baseDir}`);

    const targetLower = target.toLowerCase();

    if (targetLower === 'all') {
        const generatedDirs = listGeneratedDirectories();
        
        if (generatedDirs.length === 0) {
            console.log('ℹNo hay directorios generados para eliminar.');
            return;
        }
        
        console.log('\nEliminando todos los directorios generados:');
        let successCount = 0;
        
        for (const dir of generatedDirs) {
            const dirPath = path.join(baseDir, dir);
            console.log(`\nIntentando eliminar: ${dirPath}`);
            if (deleteFolderRecursive(dirPath)) {
                // Remove module from app.module
                try {
                    removeModuleFromAppModule(dir);
                } catch (err) {
                    console.warn(`No se pudo actualizar app.module para ${dir}: ${err.message}`);
                }
                successCount++;
            }
        }
        
        console.log(`\nResultado: ${successCount}/${generatedDirs.length} directorios eliminados correctamente`);
        return;
    }

    let modelToDelete;
    if (!isNaN(target)) {
        const index = parseInt(target) - 1;
        if (index >= 0 && index < models.length) {
            modelToDelete = models[index].name.toLowerCase();
        } else {
            console.log('Opción no válida, ingrese una opción correcta (Ctrl+C para salir).');
            return;
        }
    } else {
        const model = models.find(m => m.name.toLowerCase() === targetLower);
        modelToDelete = model ? model.name.toLowerCase() : targetLower;
    }

    const dirPath = path.join(baseDir, modelToDelete);
    console.log(`\nIntentando eliminar: ${dirPath}`);
    
    if (deleteFolderRecursive(dirPath)) {
        // Remove module from app.module
        try {
            removeModuleFromAppModule(modelToDelete);
        } catch (err) {
            console.warn(`No se pudo actualizar app.module para ${modelToDelete}: ${err.message}`);
        }
        console.log(`\nEstructura eliminada correctamente para: ${modelToDelete}`);
    } else {
        console.log(`\n No se pudo eliminar la estructura para: ${modelToDelete}`);
    }
}

main();