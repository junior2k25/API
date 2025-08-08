import { conection } from "./conection.js";


export async function listarpizza() {
  const comando = `
    SELECT *
      FROM pizza
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inserirpizza(novopizza) {
  const comando = `
    INSERT INTO pizza(nm_pizzaria,nm_sabor,vl_valor_pizza,qtd_pizzas,ds_doce_ou_salgada)
               values (?, ?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novopizza.nm_pizzaria, novopizza.nm_sabor, novopizza.vl_da_pizza, novopizza.qtd_pizzas, novopizza.ds_doce_ou_salgada])
  return i
}