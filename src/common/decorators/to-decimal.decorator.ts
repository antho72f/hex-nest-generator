import { Transform } from 'class-transformer';
import { toDecimal } from '../utils/decimal.utils';

export function ToDecimal() {
    return Transform(({ value }) => toDecimal(value));
}

export function ToDecimalOrNull() {
    return Transform(({ value }) => value === null ? null : toDecimal(value));
}