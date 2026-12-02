import express from 'express';

import{
    adicionar,
    buscarPorId,
    listar
} from "../controller/usuarioController.js";

const rotas = express.Router();
    rotas.post('/add', adicionar);
    rotas.get('/listar', listar);
    rotas.get('/:id', buscarPorId);


export default rotas;