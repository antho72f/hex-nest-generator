import { PartialType } from "@nestjs/swagger";
import { CreateEstadosDto } from "./create-estados.dto";

export class UpdateEstadosDto extends PartialType(CreateEstadosDto) {}
