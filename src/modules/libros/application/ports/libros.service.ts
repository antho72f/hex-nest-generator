import { CreateLibrosDto } from "../dto/create-libros.dto";
import { LibrosResponseDto } from "../dto/libros-response.dto";
import { UpdateLibrosDto } from "../dto/update-libros.dto";

export abstract class LibrosService {
    abstract createLibros(data: CreateLibrosDto): Promise<LibrosResponseDto>;
    abstract getAllLibross(): Promise<LibrosResponseDto[]>;
    abstract getLibrosById(id: string): Promise<LibrosResponseDto>;
    abstract updateLibros(id: string, data: UpdateLibrosDto): Promise<LibrosResponseDto>;
    abstract deleteLibros(id: string): Promise<void>;
}
