import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';
import type { Rol } from '../usuarios/entities/usuario.entity.js';

export type UsuarioAutenticado = {
    sub: number;
    email: string;
    rol: Rol;
};

export const IS_PUBLIC = 'isPublic';
export const ROLES = 'roles';

export const Public = () => SetMetadata(IS_PUBLIC, true);

export const Roles = (...roles: Rol[]) => SetMetadata(ROLES, roles);

export const UsuarioActual = createParamDecorator((_data: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<{ usuario: UsuarioAutenticado }>().usuario,
);
