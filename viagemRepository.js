import { conection } from "./conection.js";


export async function listaviagem() {
  const comando = `
    SELECT *
      FROM viagem
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inserirviagem(novoviagem) {
  const comando = `
    INSERT INTO viagem (nm_lugar,vl_vaalor_da_viagem,dt_dia_da_viagem,bt_gostou,bt_voltaria)
               values (?,?,?,?,?,?);
  `

  const [info] = await conection.query(comando, [novoviagem.nm_lugar, novoviagem.vl_valor_da_viagem, novoviagem.dt_dia_da_viagem, novoviagem.bt_gostou, novoviagem.bt_voltaria,])
  return info.insertId;
}