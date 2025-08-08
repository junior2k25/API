import { conection } from "./conection.js";


export async function listafuncionariol() {
  const comando = `
    SELECT *
      FROM funcionario
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inserirfuncionario(novofuncionario) {
  const comando = `
    INSERT INTO funcionario (Vl_salario,Nm_funcionario,Ds_cargo,Dt_contratacao,Nm_setor)
               values (?,?,?,?,?);
  `

  const [info] = await conection.query(comando, [novofuncionario.Vl_salario, novofuncionario.nm_funcionario, novofuncionario.Ds_cargo, novofuncionario.Dt_contratacao, novofuncionario.Nm_setor])
  return info.insertId;
}