import { conection } from "./conection.js";


export async function listahospital() {
  const comando = `
    SELECT *
      FROM curso
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inserirhospital(novohospital) {
  const comando = `
    INSERT INTO hospital(nm_hospital,nm_medico,ds_cargo,bt_ativo,hr_espediente)
               values (?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novohospital.nm_hospital, novohospital.nm_medico, novohospital.ds_cargo, novohospital.bt_ativo, novohospital.hr_espediente])
  return info.insertId;
}