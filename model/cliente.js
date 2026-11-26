import { DataTypes } from "sequelize";
import conexao from '../config/database.js';


const Cliente = conexao.define('Cliente', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    idade: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

export default Cliente;