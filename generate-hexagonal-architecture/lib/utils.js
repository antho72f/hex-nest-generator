function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function prismaTypeToTsType(prismaType) {
    // Extraer el tipo base (eliminar modificadores como ?, @id, etc.)
    const type = prismaType.split('?')[0].split('@')[0].trim();

    const typeMap = {
        'String': 'string',
        'Boolean': 'boolean',
        'Int': 'number',
        'Float': 'number',
        'Decimal': 'unknown',
        'DateTime': 'Date',
        'Json': 'any',
        'BigInt': 'number'
    };

    return typeMap[type] || 'unknown';
}

module.exports = {
    capitalize,
    prismaTypeToTsType
};