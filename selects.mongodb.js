/* CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DO BANCO DE DADOS */
const database = 'BD3-NoSQL-Produtos';

/* CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DA COLEÇÃO DE ARQUIVOS */
const collection = 'bd3-nosql-atv7';

/* DEFINE O BANCO DE DADOS QUE SERÁ UTILIZADO, CASO NÃO EXISTA SERÁ CRIADO */
use(database);

/* CRIA UMA COLEÇÃO DE DADOS */
db.createCollection(collection);

/* SELECIONA PRODUTOS COM O VALOR MAIOR QUE 700 */
// db[collection].find({
//     valor:{$gt:700}
// });

/* SELECIONA OS PRODUTOS COM UM VALOR MENOR QUE 450 */
// db[collection].find({
//     valor:{$lt:450}
//});

/* SELECIONA PRODUTOS COM VALOR MAIOR OU IGUAL A 500 REAIS
E SELECIONA PRODUTOS COM VALOR MENOR OU IGUAL A 950 REAIS*/
db[collection].find({
    $and:[
        {valor:{$gte:500}},
        {valor:{$lte:950}}
    ]
});