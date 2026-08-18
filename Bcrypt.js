import express from 'express';
import bcrypt from 'bcryptjs';
const port = 3000;
const app = express();


app.get('/string/:texto', async (req, res) => {

    const senha = req.params.texto;

    const hash = await bcrypt.hash(senha, 10);

    const verify = await bcrypt.compare(senha, hash);

    res.json({
     senha,
     hash,
     verify
    });


});

app.listen(port, () => {

console.log(`http://localhost:${port}`)

});
