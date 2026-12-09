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

export const listar = async (req, res) => {
    try {
        const clientes = await Cliente.findAll();

        res.status(200).json(clientes);

    } catch (erro) {
        res.status(500).json({
            message: 'Erro ao listar clientes',
            erro: erro.message
        });
    }
};

export const buscarPorId = async (req,res) => {

    try{
       const clientes = await Cliente.findByPk(req.params.id);
        if(!cliente){
            return res.status(404).json({
                message: 'Cliente não encontrado'
            });

        }

    }catch(erro){
        res.status(500).json({
            message: 'Erro ao buscar Cliente'
        });

    }
};

export const atualizar = async (req, res) =>{
    try{
        const Cliente = await cliente.findByPk(req.params.id);
        if(!cliente){
            return res.status(404).json({
                mensagem: 'Cliente não encontrado'
            });
        }
        
    }catch(erro){
        res.status(500).json({
            message: 'Erro ao atualizar Cliente'
        });
    }
};