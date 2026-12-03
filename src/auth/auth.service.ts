import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import type { UsuarioAutenticado } from './decorators.js';
import type { LoginDto } from './dto/login.dto.js';
import type { RegistroDto } from './dto/registro.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private readonly usuariosService: UsuariosService,
        private readonly jwtService: JwtService,
    ) {}

    async registro({ nombre, email, password }: RegistroDto) {
        const hash = await bcrypt.hash(password, 10);
        return this.usuariosService.create({ nombre, email, password: hash });
    }

    async login({ email, password }: LoginDto) {
        const usuario = await this.usuariosService.findByEmailConPassword(email);
        const valido = usuario && (await bcrypt.compare(password, usuario.password));
        if (!valido) throw new UnauthorizedException('Credenciales incorrectas');

        const payload: UsuarioAutenticado = { sub: usuario.id, email: usuario.email, rol: usuario.rol };
        return { access_token: await this.jwtService.signAsync(payload) };
    }
}
