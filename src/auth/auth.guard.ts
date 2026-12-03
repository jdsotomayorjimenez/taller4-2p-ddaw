import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { IS_PUBLIC, type UsuarioAutenticado } from './decorators.js';

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private readonly jwtService: JwtService,
        private readonly reflector: Reflector,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const esPublica = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (esPublica) return true;

        const request = context.switchToHttp().getRequest<Request & { usuario?: UsuarioAutenticado }>();
        const [tipo, token] = request.headers.authorization?.split(' ') ?? [];
        if (tipo !== 'Bearer' || !token) {
            throw new UnauthorizedException('Token no proporcionado');
        }
        try {
            request.usuario = await this.jwtService.verifyAsync<UsuarioAutenticado>(token);
        } catch {
            throw new UnauthorizedException('Token inválido o expirado');
        }
        return true;
    }
}
