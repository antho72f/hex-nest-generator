import { Decimal } from '@prisma/client/runtime/client';

export const toDecimal = (value: unknown): Decimal | null => {
    if (value === null || value === undefined) return null;
    if (value instanceof Decimal) return value;
    
    try {
        return new Decimal(value.toString());
    } catch (error) {
        return null;
    }
};

export const toStrictDecimal = (value: unknown): Decimal => {
    if (value === null || value === undefined) {
        throw new Error('Value cannot be null or undefined');
    }
    
    if (value instanceof Decimal) {
        return value;
    }
    
    try {
        return new Decimal(value.toString());
    } catch (error) {
        throw new Error(`Value '${value}' cannot be converted to Decimal`);
    }
};

export const isDecimal = (value: unknown): value is Decimal => {
    return value instanceof Decimal;
};