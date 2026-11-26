import express from 'express';
import conexao from './config/database.js';
import clienteRoute from './routes/clienteRoute.js';


const app = express();

app.use(express.json());
app.use('/cliente', clienteRoute);

app.get('/', (req, res) => {
    res.send('Servidor rodando');
});

const iniciar = async () => {
     try {

        await conexao.authenticate();

        console.log('Banco de dados conectado com sucesso!');

        await conexao.sync();

        console.log('Tabela sincronizada');

        app.listen(3000, () => {
            console.log('Servidor rodando na porta 3000');
        });

    } catch (erro) {

        console.log('Erro ao rodar o servidor:', erro);

    }
    
};

iniciar();