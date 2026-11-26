import Cliente from '../model/cliente.js';

export const adicionar = async (req, res) => {

    try {

        const { nome, email, idade } = req.body;

        const cliente = await Cliente.create({
            nome,
            email,
            idade
        });

        res.status(201).json(cliente);

    } catch (erro) {

        res.status(500).json({
            message: 'Erro ao cadastrar cliente',
            erro: erro.message
        });

    }

};