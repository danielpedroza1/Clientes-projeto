import express from "express";
import { Cliente } from "./models/Clientes.js";
const app = express();
const port = 3000;
app.use(express.json())

// Rota de criação
app.post('/cadastrar', function (req, res) {
    const { nome, telefone, status } = req.body
    // validar
    if (!nome || !telefone || !status) {
        return res.status(400).json({ erro: "Preencha os campos corretamente" })
    }

    Cliente.create({ nome, telefone, status }).then((cliente) => {
        res.status(201).json({
            mensagem: "cliente cadastro com sucesso",
            cliente,
        })


    }).catch(() => {
        res.status(500).json({ erro: "Erro no cadastro do cliente" });
    });


});

//Rota de delete
app.delete('/delete/:id', function (req, res) {
    Cliente.destroy({ where: { id: req.params.id } })
        .then(LinhasAfetadas => {
            if (LinhasAfetadas === 0) {
                return res.status(400).json({ erro: "Cliente nao encontrado" })
            }
            res.status(200).send();
        })
        .catch(() => {
            res.status(500).json({ erro: "Erro ao apagar o cliente" })
        });
});

// Rota de atualizar
app.patch('/atualizar/:id', function (req, res) {
    Cliente.update(
        {
            nome: req.body.nome,
            telefone: req.body.telefone,
            status: req.body.status
        },
        { where: { id: req.params.id } },
    )
        .then(([LinhasAfetadas]) => {
            if (LinhasAfetadas === 0) {
                return res.status(400).json({ erro: "cliente nao encontrado" })
            }
            return res.status(200).json({ mensagem: "cliente atualizado com sucesso" })
        })
        .catch(() => {
            res.status(500).json({ erro: "Erro ao atualizar o cliente" })
        })
})
// Rota de leitura
app.get("/", function (req, res) {
    Cliente.findAll()
        .then(clientes => {
            res.status(200).json(clientes)
        })
        .catch(() => {
            res.status(500).json({ erro: "Erro ao buscar clientes" })
        })
})
// escutar
app.listen(port, function () {
    console.log("Servidor rodando");
});