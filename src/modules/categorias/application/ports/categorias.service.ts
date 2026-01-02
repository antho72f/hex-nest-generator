import { CreateCategoriasDto } from "../dto/create-categorias.dto";
import { CategoriasResponseDto } from "../dto/categorias-response.dto";
import { UpdateCategoriasDto } from "../dto/update-categorias.dto";

export abstract class CategoriasService {
    abstract createCategorias(data: CreateCategoriasDto): Promise<CategoriasResponseDto>;
    abstract getAllCategoriass(): Promise<CategoriasResponseDto[]>;
    abstract getCategoriasById(id: string): Promise<CategoriasResponseDto>;
    abstract updateCategorias(id: string, data: UpdateCategoriasDto): Promise<CategoriasResponseDto>;
    abstract deleteCategorias(id: string): Promise<void>;
}
