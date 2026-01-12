import express from 'express';

const app = express();
app.use(express.json());
const PORT = 3000;

const entregas = [
    { id: 1, motorista: 'Carlos', status: 'em_rota', veiculo: 'Caminhão 01' },
    { id: 2, motorista: 'Ana', status: 'entregue', veiculo: 'Van 03' },
    { id: 3, motorista: 'João', status: 'pendente', veiculo: 'Caminhão 02' },
    { id: 4, motorista: 'Carlos', status: 'em_rota', veiculo: 'Van 01' }
];

app.get('/status', (req, res) => {
    res.status(200).send("Status da API: Ativa.")
})

app.get('/entregas', (req, res) => {
    try {
        if (entregas.length > 0) {
            res.status(200).json(entregas);
        }

        else {
            res.status(404).json({ message: "Não foi encontrada nenhuma entrega registrada" });
        }
    } catch (error) {
        res.status(404);
        throw new Error('Não foi encontrada nenhuma entrega registrada.');
    }
});

app.get('/entregas/ativas', (req, res) => {
    try {
        const entregasAtivas = entregas.filter(
            entrega => entrega.status === 'em_rota'
        );

        res.status(200).json(entregasAtivas);
    } catch (error) {
        res.status(404);
        throw new Error('Não foi encontrada nenhuma entrega em rota.');
    }

});

app.get('/entregas/pendentes', (req, res) => {
    try {
        const pendentes = entregas.filter(entrega => entrega.status === "pendente");
        const relatorio = {
            pendentes
        };

        res.status(200).json(relatorio);
    } catch (error) {
        res.status(404);
        throw new Error('Não foi encontrada nenhuma entrega pendente.');
    }

});

app.get('/entregas/resumo', (req, res) => {
    try {
        const resumo = entregas.map(entrega => ({
            id: entrega.id,
            status: entrega.status
        }));

        res.status(200).json(resumo);
    } catch (error) {
        res.status(404);
        throw new Error('Não foi encontrada nenhuma entrega registrada.');
    }
});

app.get('/motoristas', (req, res) => {
    try {
        const { nome } = req.query;

        if (nome) {
            const filtrados = entregas.filter(e => e.motorista.toLowerCase() === nome.toLowerCase());

            if (filtrados.length > 0) {
                return res.status(200).json(filtrados);
            }

            else {
                return res.status(404).json({ message: "Motorista não encontrado" });
            }
        }

        const nomesUnicos = [...new Set(entregas.map(e => e.motorista))];

        res.status(200).json(nomesUnicos);
    } catch (error) {
        res.status(404);
        throw new Error('Não foi encontrado nenhum motorista registrado.');
    }
});

app.get('/relatorio', (req, res) => {
    try {
        const total = entregas.length;
        const emRota = entregas.filter(e => e.status === 'em_rota').length;
        const entregues = entregas.filter(e => e.status ===
            'entregue').length;
        const totalPorMotorista = {};
        let motoristaComMais = "";
        let maiorQuantidade = 0;
        entregas.forEach(entrega => {
            const nome = entrega.motorista;
            totalPorMotorista[nome] = (totalPorMotorista[nome] || 0) + 1;
        });

        entregas.forEach(entrega => {
            const nome = entrega.motorista;
            if (totalPorMotorista[nome] > maiorQuantidade) {
                maiorQuantidade = totalPorMotorista[nome];
                motoristaComMais = nome;
            }
        });

        const relatorio = {
            total,
            emRota,
            entregues,
            motoristaComMais,
            maiorQuantidade,
            totalPorMotorista
        };

        res.status(200).json(relatorio);
    } catch (error) {
        res.status(404);
        throw new Error('Não foi possível gerar um relatório.');
    }
});

app.post('/entregas', (req, res) => {
    try {
        const conteudo = req.body;

        entregas.push(conteudo);

        res.status(201).json({
            status: "Objeto criado com sucesso.",
            conteudo
        });
    } catch (error) {
        res.status(500);
        throw new Error('Não foi possível criar o objeto.');
    }
});

app.put('/entregas/:id', (req, res) => {
    try {
        const id = entregas.findIndex(entrega => entrega.id == req.params.id);

        entregas[id] = { ...entregas[id], ...req.body };

        res.status(200).json({
            status: "Item modificado com sucesso",
            modificacoes: req.body
        })
    } catch (error) {
        res.status(404);
        throw new Error('Não foi possível modificar o objeto.');
    }
});

app.delete('/entregas/:id', (req, res) => {
    const index = entregas.findIndex(entrega => entrega.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Entrega não encontrada." });
    }

    entregas.splice(index, 1);

    res.status(200).json({ message: `Item de ID: ${req.params.id} deletado com sucesso.` });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em https://localhost:${PORT}`);
});