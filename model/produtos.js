import { DataTypes } from "sequelize";
import conexao from "../config/database";
import { Types } from "mysql2";

const Produto = conexao.define(`Produto`,{
    nome:{
        type:DataTypes.STRING,
        allowNull:false
    },
    descricao:{
        type:DataTypes.STRING,
        allowNull:false
    },
    preco:{
        type:DataTypes.DECIMAL,
        allowNull:false,
        unique: true
    },
    quantidade:{
        type:DataTypes.INTEGER
    }
});

export default Produto;