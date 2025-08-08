import { conection } from "./conection.js";


export async function listarestado() {
  const comando = `
    SELECT *
      FROM estados
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inserirestado(novoestado) {
  const comando = `
    INSERT INTO estado (nm_estado,nm_regiao,qtd_pessoas,vl_valor_do_estado,bt_famosa)
               values (?,?,?,?,?);
  `

  const [info] = await conection.query(comando, [novoestado.nm_estado, novoestado.nm_regiao, novoestado.qtd_pessoas, novoestado.vl_valor_do_estado, novoestado.bt_famosa,])
  return info.insertId;
}