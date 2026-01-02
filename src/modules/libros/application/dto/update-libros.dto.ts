import { PartialType } from "@nestjs/swagger";
import { CreateLibrosDto } from "./create-libros.dto";

export class UpdateLibrosDto extends PartialType(CreateLibrosDto) {}
