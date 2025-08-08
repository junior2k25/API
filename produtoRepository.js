import { conection } from "./conection.js";


export async function listarproduto() {
  const comando = `
    SELECT *
      FROM produtos
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inserirproduto(novoproduto) {
  const comando = `
    INSERT INTO produtos (nm_produto,vl_preco,vl_preco_promocional,bt_destaque,bt_promocao,bt_disponivel,qtd_estoque, ds_detalhes)
               values (?,?,?,?,?,?,?,?);
  `

  const [info] = await conection.query(comando, [novoproduto.nm_produto, novoproduto.vl_preco, novoproduto.vl_preco_promocional, novoproduto.bt_destaque, novoproduto.bt_promocao, novoproduto.bt_disponivel, novoproduto.qtd_estoque, novoproduto.ds_detalhes])
  return info.insertId;
}