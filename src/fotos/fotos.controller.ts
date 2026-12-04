import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Public, Roles, UsuarioActual, type UsuarioAutenticado } from '../auth/decorators.js';
import { Rol } from '../usuarios/entities/usuario.entity.js';
import { CreateFotoDto } from './dto/create-foto.dto.js';
import { QueryFotosDto } from './dto/query-fotos.dto.js';
import { UpdateFotoDto } from './dto/update-foto.dto.js';
import { FotosService } from './fotos.service.js';

@ApiTags('fotos')
@Controller('fotos')
export class FotosController {
    constructor(
        private readonly fotosService: FotosService,
    ) {}

    @Public()
    @Get()
    findAll(@Query() filtro: QueryFotosDto) {
        return this.fotosService.findAll(filtro);
    }

    @Public()
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.fotosService.findOne(id);
    }

    @ApiBearerAuth()
    @Post()
    create(@Body() dto: CreateFotoDto, @UsuarioActual() usuario: UsuarioAutenticado) {
        return this.fotosService.create(dto, usuario.sub);
    }

    @ApiBearerAuth()
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateFotoDto,
        @UsuarioActual() usuario: UsuarioAutenticado,
    ) {
        return this.fotosService.update(id, dto, usuario);
    }

    @Roles(Rol.ADMIN)
    @ApiBearerAuth()
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.fotosService.remove(id);
    }
}
