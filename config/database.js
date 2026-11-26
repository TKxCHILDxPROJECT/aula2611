import { Sequelize } from "sequelize";

const conexao = new Sequelize(
    'aula2611',
    'root',
    'cimatec',
    {
        host: 'localhost',
        dialect: 'mysql',
        port: 3309
    }
);

export default conexao;