import express from 'express';
import { readSensorFile, writeSensorFile } from './utils/sensorFile.js';

// Express
const app = express();

// Habilitando json;
app.use(express.json())

app.use((_req, res, next) => {
	res.header("Access-Control-Allow-Origin", "*");
	res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
	res.header(
		"Access-Control-Allow-Headers",
		"Content-Type, bypass-tunnel-reminder",
	);
	next();
});


const PORT = 3030;

/*
const sensores = [
	{
		id: "SNN-001",
		localizacao: "Note Superior",
	},
	{
		id: "SNN-002",
		localizacao: "Sul Superior",
	},
]; */

// Lista de Sensores
app.get('/api/v1/status', (req, res) => {
	res.status(200).json({ message: "Servidor Operante!" })
});

app.get('/api/v1/sensores', async (req, res) => {
	const sensores = await readSensorFile()
	res.status(200).json({ sensores: sensores })
});

app.post('/api/v1/sensores', async (req, res) => {
	try {
		const { id, localizacao, temp } = req.body;

		if (!id) {
			throw new Error("ID obrigatório")
		}

		// Montar objeto sensor;
		const sensor = { id, localizacao, temp };
		// pega a lista de sensores
		const sensores = await readSensorFile();
		// Verificar se o sensor já está salvo
		sensores.push(sensor);
		await writeSensorFile(sensores);
		res.status(201).json({ status: "success", data: sensor })
	} catch (error) {
		console.log(error)
		res.status(500).json({ status: "fail", message: "Error interno no servidor" })
	}
})

// Atualização e DELETE

app.put("/api/v1/sensores/:id", async (req, res) => {
	// id e dados do sensor atualizado, req.params.id
	const { id } = req.params;
	const { localizacao, temp } = req.body;
	try {
		const sensores = await readSensorFile();
		// Se o sensor estiver na lista, retorna o index da sua localização se não estiver retorna -1
		const findSensorId = sensores.findIndex(sensor => sensor.id == id);
		if (findSensorId === -1) {
			throw new Error("Sensor não está salvo na lista!");
		}
		const sensorUpdate = { id, localizacao, temp };
		sensores[findSensorId] = { ...sensores[findSensorId], ...sensorUpdate };
		await writeSensorFile(sensores);
		res.status(200).json({ message: "success", data: sensorUpdate })
	} catch (error) {
		res.status(500).json({ status: "fail", message: "Erro interno do servidor!" })
	}
})

// Adicionando DELETE do desafio extra

app.delete("/api/v1/sensores/:id", async (req, res) => {
	const { id } = req.params;

	try {
		const sensores = await readSensorFile();
		const findSensorIndex = sensores.findIndex(sensor => sensor.id == id);

		if (findSensorIndex === -1) {
			return res.status(404).json({
				status: "fail",
				message: "Sensor não encontrado na lista!"
			});
		}

		sensores.splice(findSensorIndex, 1);

		await writeSensorFile(sensores);
		res.status(200).json({ status: "success", message: "Sensor excluído com sucesso" });
	} catch (error) {
		res.status(500).json({ status: "fail", message: "Erro interno do servidor!" });
	}
});

// Criar o servidor
app.listen(PORT, () => {
	console.log(`Servidor rodando na porta: ${PORT}`);
})
