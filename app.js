const express = require('express');
const exphbs = require('express-handlebars');
const sequelize = require('./config/db');
const Produto = require('./models/produto.model');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.engine('handlebars', exphbs.engine({defaultLayout: false}));
app.set('view engine', 'handlebars');

const Usuario = require('./models/usuario.model');

app.get('/exercicio4', async (req, res) => {
    await Produto.create({
        nome: 'Picolé de morango',
        preco: 2.25
    });
    await Produto.create({
        nome: 'Picolé de Uva',
        preco: 2.25
    });
    await Produto.create({
        nome: 'Picolé de ninho com nutela',
        preco: 3.50
    });
    const produtos = await Produto.findAll();
    console.log(produtos);
    res.send('3 produtos criados com sucesso!');
});

app.get('/exercicio5', async (req, res) => {
    const id = 2; 
    const produto = await Produto.findByPk(id);

    if (!produto) {
        console.log('Produto não encontrado');
        res.send('Produto não encontrado');
    }else{
        console.log('Nome:', produto.nome);
        console.log('Preço:', produto.preco);
        res.send('Produto encontrado!');
    }
});

app.get('/exercicio6', async (req, res) => {
    const id = 1;
    const produto = await Produto.findByPk(id);
    produto.preco = produto.preco + 1;
    await produto.save();
    console.log('Nome:', produto.nome);
    console.log('Novo preço:', produto.preco);

    res.send('Preço do produto atualizado com sucesso!');
});


app.get('/exercicio6/deletar', async (req, res) => {
    const product = await Produto.findByPk(3);
    await product.destroy();

    const produtosSobra = await Produto.findAll({raw:true});
    res.send('produto deletado com sucesso!');
})

app.get('/produtos', async (req, res) => {
    const prod = await Produto.findAll({raw:true});
    res.json(prod);
});

app.post('/produtos', async (req, res) => {
       const { nome, preco } = req.body;

    await Produto.create({
        nome,
        preco
    });

    res.send('Produto criado com sucesso!');
});

app.get('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    const produto = await Produto.findByPk(id);

    if(!produto){
        res.send('Produto não encontrado');
    }else{
        await produto.destroy();
        res.send('Produto deletado com sucesso!');
    }
});

app.get('/usuarios', async (req, res) => {
    const usuarios = await Usuario.findAll({ raw: true });

    res.render('usuarios', {
        usuarios
    }); 
  
});

app.post('/usuarios', async (req, res) => {
       const { nome, email, idade } = req.body;

    await Usuario.create({
        nome,
        email,
        idade
    });

    res.redirect('/usuarios');
});

app.post('/usuarios/deletar/:id', async (req, res) => {
    const { id } = req.params;

    const usuario = await Usuario.findByPk(id);

    if (usuario) {
        await usuario.destroy();
    }

    res.redirect('/usuarios');
});



async function conectarBD() {
    try {   
        await sequelize.sync();
        console.log('Conexão com o banco estabelecida!');
    } catch (erro) {
        console.error(erro);
    }
}
conectarBD();

app.listen(
    3000,
    () => console.log('Servidor em execução')
)