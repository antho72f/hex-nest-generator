import { CreatePrestamosDto } from "../dto/create-prestamos.dto";
import { PrestamosResponseDto } from "../dto/prestamos-response.dto";
import { UpdatePrestamosDto } from "../dto/update-prestamos.dto";

export abstract class PrestamosService {
    abstract createPrestamos(data: CreatePrestamosDto): Promise<PrestamosResponseDto>;
    abstract getAllPrestamoss(): Promise<PrestamosResponseDto[]>;
    abstract getPrestamosById(id: string): Promise<PrestamosResponseDto>;
    abstract updatePrestamos(id: string, data: UpdatePrestamosDto): Promise<PrestamosResponseDto>;
    abstract deletePrestamos(id: string): Promise<void>;
}
