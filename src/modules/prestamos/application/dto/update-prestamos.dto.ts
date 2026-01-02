import { PartialType } from "@nestjs/swagger";
import { CreatePrestamosDto } from "./create-prestamos.dto";

export class UpdatePrestamosDto extends PartialType(CreatePrestamosDto) {}
