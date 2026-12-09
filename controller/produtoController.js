import Produto from "../model/produtos";
import Proutos from "../model/produtos";

export const adicionar = async(req, res) => {
    try{

        const {nome, preco, descricao, quantidade} = req.body;

        const produto = await Produto.create({

        nome,
        preco,
        descricao,
        quantidade

        });

        res.status(201).json(produto);

    }catch(erro){
        res.status(500).json({
            message: ' Erro ao cadastar produto',
            erro: erro.message
        });

    }
};

export const listar = async(req,res) =>{
    try{
         const produtos = await Produto.findAll();

        res.status(200).json(produtos); 
    } catch (erro){
        res.status(500).json({
            message: ' Erro ao listar produtos',
            erro: erro.message
        });
    }
};

export const buscarPorId = async (req,res) => {
    try{
        const produtos = await Produto.findByPk(req.params.id);
        if(!produto){
            return res.status(404).json({
                message:'usuario não encontrado'
            });
        }
    }catch(erro){
        res.status(500).json({
            message:'Erro ao buscar usuario'
        });
    }
};

export const atualizar = async (req, res) =>{
    const produto = await produto.findByPk(req.params.id);
    try{
    if(!produto){
        return res.status(400).json({
            mensagem: 'produto não encontrado'
        });

        }
    }catch(erro){
        res.status(500).json({
            message: 'erro ao atualizar produto'
        });
    }

};