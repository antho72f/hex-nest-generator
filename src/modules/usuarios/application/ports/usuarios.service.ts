import { CreateUsuariosDto } from "../dto/create-usuarios.dto";
import { UsuariosResponseDto } from "../dto/usuarios-response.dto";
import { UpdateUsuariosDto } from "../dto/update-usuarios.dto";

export abstract class UsuariosService {
    abstract createUsuarios(data: CreateUsuariosDto): Promise<UsuariosResponseDto>;
    abstract getAllUsuarioss(): Promise<UsuariosResponseDto[]>;
    abstract getUsuariosById(id: string): Promise<UsuariosResponseDto>;
    abstract updateUsuarios(id: string, data: UpdateUsuariosDto): Promise<UsuariosResponseDto>;
    abstract deleteUsuarios(id: string): Promise<void>;
}
