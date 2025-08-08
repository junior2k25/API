import { listarCursos } from './cursoRepository.js';
import { listarproduto, inserirproduto } from './produtoRepository.js';
import { listarestado, inserirestado } from './estadoRepository.js';
import { listarmusicas, inserirmusicas } from './musicaRepository.js';
import { listaviagem, inserirviagem} from './viagemRepository.js';
import { listahospital, inserirhospital} from './hospitalRepository.js';
import { listafuncionariol, inserirfuncionario} from './funcionarioRepository.js';
import { listardesenho, inseridesenho} from './desenhoRepository.js';
import { listarpizza, inserirpizza} from './pizzaRepository.js';
import { listartenis, inseritenis} from './tenisRepository.js';

import express from 'express'
const api = express();
api.use(express.json());

//curso

api.get('/curso', async (req, resp) => {
  let registros = await listarCursos();
  resp.send(registros);
})

api.post('/curso', async (req, resp) => {
  let novoCurso = req.body;

  let id = await inserirCurso(novoCurso);
  resp.send({ novoId: id });
})

//musicas

api.get('/musica', async (req, resp) => {
  let registros = await listarmusicas();
  resp.send(registros);
})

api.post('/musica', async (req, resp) => {
  let novomusicas = req.body;

  let id = await inserirmusicas(novomusicas);
  resp.send({ novoId: id });
})

//produto

api.get('/produto', async (req, resp) => {
  let registros = await listarproduto();
  resp.send(registros);
})

api.post('/produto', async (req, resp) => {
  let novoproduto = req.body;

  let id = await inserirproduto(novoproduto);
  resp.send({ novoId: id });
})



//estado

api.get('/estado', async (req, resp) => {
  let registros = await listarestado();
  resp.send(registros);
})

api.post('/estado', async (req, resp) => {
  let novoestado = req.body;

  let id = await inserirestado(novoestado);
  resp.send({ novoId: id });
})


//viagem

api.get('/viagem', async (req, resp) => {
  let registros = await listaviagem();
  resp.send(registros);
})

api.post('/viagem', async (req, resp) => {
  let novoCurso = req.body;

  let id = await inserirviagem(novoviagem);
  resp.send({ novoId: id });
})

//hospital

api.get('/hospital', async (req, resp) => {
  let registros = await listahospital();
  resp.send(registros);
})

api.post('/hospital', async (req, resp) => {
  let novohospital = req.body;

  let id = await inserirhospital(novohospital);
  resp.send({ novoId: id });
})

//funcionrio

api.get('/funcionario', async (req, resp) => {
  let registros = await listafuncionariol();
  resp.send(registros);
})

api.post('/funcionario', async (req, resp) => {
  let novofuncionario = req.body;

  let id = await inserirfuncionario(novofuncionario);
  resp.send({ novoId: id });
})

//desenho


api.get('/desenho', async (req, resp) => {
  let registros = await listardesenho();
  resp.send(registros);
})

api.post('/desenho', async (req, resp) => {
  let novodesenho = req.body;

  let id = await inseridesenho(novodesenho);
  resp.send({ novoId: id });
})

//pizza


api.get('/pizza', async (req, resp) => {
  let registros = await listarpizza();
  resp.send(registros);
})

api.post('/pizza', async (req, resp) => {
  let novopizza = req.body;

  let id = await inseripizza(novopizza);
  resp.send({ novoId: id });
})


//tenis


api.get('/tenis', async (req, resp) => {
  let registros = await listartenis();
  resp.send(registros);
})

api.post('/tenis', async (req, resp) => {
  let novotenis= req.body;

  let id = await inseritenis(novotenis);
  resp.send({ novoId: id });
})

api.listen(5010, () => console.log('API subiu com sucesso!'))