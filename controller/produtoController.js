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
    try
}