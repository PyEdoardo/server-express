import express from 'express';

const PORT = 3000;
const app = express();

app.get('/', async (req, res) => {
    res.send("Olá mundo");
});

app.listen(PORT, () => {
    console.log(`Server rodando na porta: ${PORT}`);
})

