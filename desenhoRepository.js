import { conection } from "./conection.js";


export async function listardesenho() {
  const comando = `
    SELECT *
      FROM desenho
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inseridesenho(novodesenho) {
  const comando = `
    INSERT INTO desenho (nm_desenho,classificacao_etaria,ano_lancamento,genero)
               values (?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novodesenho.nm_desenho, novodesenho.classificacao_etaria, novodesenho.ano_lancamento, novodesenho.genero])
  return info.insertId;
}