import 'dotenv/config'
import * as joi from 'joi'

interface EnvironmentVariables {
    PORT: number,
    DATABASE_URL: string,
    TYPE: string,
}

const environmentSchema = joi.object({
    PORT: joi.number().required(),
    DATABASE_URL: joi.string().required(),
}).unknown();

const { value, error } = environmentSchema.validate({
    ...process.env
});

if (error) {
    throw new Error(`Environmemnt Error: ${error.message}`);
}

const env: EnvironmentVariables = value;
export const environmentVariables = {
    port: env.PORT,
    database_url: env.DATABASE_URL,
    type: env.TYPE,
}