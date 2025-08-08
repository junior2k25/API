import { conection } from "./conection.js";


export async function listarmusicas() {
  const comando = `
    SELECT *
      FROM musicas
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inserirmusicas(novomusicas) {
  const comando = `
    INSERT INTO musicas (nm_musica,ds_artista,url_musica,dt_lancamento,qtd_visualizacoes,hr_duracao,bt_destaque,ds_idioma)
               values (?,?,?,?,?,?,?,?);
  `

  const [info] = await conection.query(comando, [novomusicas.nm_musica, novomusicas.ds_artista, novomusicas.url_musica, novomusicas.dt_lancamento, novomusicas.qtd_visualizacoes, novomusicas.hr_duracao, novomusicas.bt_destaque, novomusicas.ds_idioma])
  return info.insertId;
}