import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Album } from '../../albumes/entities/albumes.entity.js';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { Etiqueta } from './etiqueta.entity.js';

@Entity('fotos')
export class Foto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    titulo: string;

    @Column({ type: 'text', nullable: true })
    descripcion?: string | null;

    @Column({ type: 'real', default: 0 })
    calificacion: number;

    @Column({ type: 'varchar', nullable: true })
    ruta?: string | null;

    @Column({ type: 'text', nullable: true })
    fotografo?: string | null;

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    @ManyToOne(() => Album, (album) => album.fotos, {
        onDelete: 'SET NULL',
        nullable: true,
    })
    album: Album | null;

    @Column({ type: 'integer', nullable: true })
    autorId: number | null;

    @ManyToOne(() => Usuario, { nullable: true })
    @JoinColumn({ name: 'autorId' })
    autor: Usuario | null;

    @ManyToMany(() => Etiqueta, (etiqueta) => etiqueta.fotos)
    @JoinTable({
        name: 'fotos_etiquetas',
        joinColumn: { name: 'foto_id' },
        inverseJoinColumn: { name: 'etiqueta_id' }
    })
    etiquetas: Etiqueta[];
}
