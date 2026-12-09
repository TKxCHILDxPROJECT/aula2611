import express from 'express';

import{
    adicionar,
    atualizar,
    buscarPorId,
    listar,
    atualizar
} from "../controller/produtoController.js";

const rotas = express.Router();
    rotas.post('/add', adicionar);
    rotas.get('/listar', listar);
    rotas.get('/:id', buscarPorId);
    rotas.get('/:id', atualizar);


export default rotas;