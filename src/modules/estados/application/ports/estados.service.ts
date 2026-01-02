import { CreateEstadosDto } from "../dto/create-estados.dto";
import { EstadosResponseDto } from "../dto/estados-response.dto";
import { UpdateEstadosDto } from "../dto/update-estados.dto";

export abstract class EstadosService {
    abstract createEstados(data: CreateEstadosDto): Promise<EstadosResponseDto>;
    abstract getAllEstadoss(): Promise<EstadosResponseDto[]>;
    abstract getEstadosById(id: string): Promise<EstadosResponseDto>;
    abstract updateEstados(id: string, data: UpdateEstadosDto): Promise<EstadosResponseDto>;
    abstract deleteEstados(id: string): Promise<void>;
}
