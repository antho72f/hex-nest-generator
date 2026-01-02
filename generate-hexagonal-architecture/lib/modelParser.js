const fs = require('fs');
const { PRISMA_SCHEMA_PATH } = require('./config');

function parsePrismaModels() {
    const schemaContent = fs.readFileSync(PRISMA_SCHEMA_PATH, 'utf-8');
    const modelRegex = /model\s+(\w+)\s*{([\s\S]*?)^}/gm;
    const models = [];

    // First collect model names
    const simpleModelRegex = /model\s+(\w+)\s*{/g;
    const modelNames = new Set();
    let m;
    while ((m = simpleModelRegex.exec(schemaContent)) !== null) {
        modelNames.add(m[1]);
    }

    const regex = /model\s+(\w+)\s*{([\s\S]*?)^}/gm;
    let match;

    while ((match = regex.exec(schemaContent)) !== null) {
        const modelName = match[1];
        const modelContent = match[2];

        // Require at least one @id field
        if (!/\@id/.test(modelContent)) continue;

        const fields = [];
        const fieldLines = modelContent.split('\n');

        for (const rawLine of fieldLines) {
            const line = rawLine.trim();
            if (!line || line.startsWith('@@') || line.startsWith('//')) continue;

            const parts = line.split(/\s+/);
            if (parts.length < 2) continue;

            const fieldName = parts[0];
            const rest = parts.slice(1).join(' ');

            const isArray = /\w+\[\]/.test(parts[1]) || parts[1].endsWith('[]');
            const isOptional = parts[1].endsWith('?') || /\?$/.test(parts[1]);

            // base type without array or optional markers
            let baseType = parts[1].replace(/\[\]/g, '').replace(/\?$/, '');
            baseType = baseType.replace(/[,;]$/, '');

            const isRelation = modelNames.has(baseType) || /@relation/.test(line);
            const hasRelationDecorator = /@relation\(/.test(line);
            const isIdField = /\@id\b/.test(line);
            const isUnique = /\@unique\b/.test(line);

            fields.push({
                name: fieldName,
                type: rest,
                baseType: baseType,
                isRelation: isRelation,
                hasRelationDecorator: hasRelationDecorator,
                relationType: isRelation ? (isArray ? 'many' : (hasRelationDecorator ? 'relation-decorator' : 'reference')) : 'none',
                isIdField: isIdField,
                isUnique: isUnique,
                isArray: isArray,
                isOptional: isOptional
            });
        }

        models.push({
            name: modelName,
            fields: fields,
            content: modelContent
        });
    }

    return models;
}

module.exports = {
    parsePrismaModels
};