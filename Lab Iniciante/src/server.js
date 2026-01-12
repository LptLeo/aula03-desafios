import express from 'express';

const app = express();
app.use(express.json());
const PORT = 3000;

app.get('/status', (req, res) => {
    res.status(200).send('Sistema do Polo Industrial funcionando');
});

app.get('/fabrica', (req, res) => {
    res.status(200).send('Polo Industrial - Unidade Manaus');
});

app.get('/maquinas', (req, res) => {
    res.status(200).send('Maquinas em operacao: 24');
});

app.get('/dados', (req, res) => {
    const dados = {
        empresa: 'Polo Industrial',
        cidade: 'Manaus',
        status: 'Operando',
        maquinasAtivas: 24,
        funcionarios: 120,
        turnoAtual: 'Manhã'
    };
    res.status(200).json(dados);
});

app.get('/relatorio', (req, res) => {
    const agora = new Date();
    const relatorio = {
        data: agora.toLocaleDateString(),
        hora: agora.toLocaleTimeString(),
        statusGeral: 'Operação normal',
        mensagem: 'Todos os sistemas estão funcionando corretamente'
    };
    res.status(200).json(relatorio);
});

app.get('/rh/resumo', (req, res) => {
    res.status(200).json({
        total_colaboradores: 1250,
        turno_atual: "Segundo Turno",
        setor_vago: "Nenhum"
    })
});

app.get('/manutencao', (req, res) => {
    res.status(200).json({
        maquinas_criticas: 0,
        ultima_revisao: "2023-10-25",
        proxima_revisao: "2023-11-25"
    })
});

app.get('/emergencia', (req, res) => {
    res.status(500).send("ALERTA: Sensor de incêndio não detectado.")
});

app.use((req, res) => {
    res.status(404).send('Rota não encontrada');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em https://localhost:${PORT}`);
})