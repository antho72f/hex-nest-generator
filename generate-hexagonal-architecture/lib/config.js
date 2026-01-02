module.exports = {
    PRISMA_SCHEMA_PATH: './prisma/schema.prisma',
    BASE_DIR: './src',
    BASE_DIR_MODULES: './src/modules',
    DIR_MODULES: 'src/modules',
    STRUCTURE_TEMPLATE: (entityName) => ({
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
                    `${entityName}.controller.ts`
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
    })
};