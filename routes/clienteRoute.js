import express from 'express';

import{
    adicionar
} from "../controller/usuarioController.js";

const rotas = express.Router();
    rotas.post('/add', adicionar);

export default rotas;