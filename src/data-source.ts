import 'dotenv/config';
import { DataSource } from 'typeorm';
import { opcionesBD } from './config/database.js';

export default new DataSource(opcionesBD());
