import { conection } from "./conection.js";


export async function listartenis() {
  const comando = `
    SELECT *
      FROM tenis
  `

  const [registros] = await conection.query(comando)
  return registros;
}


export async function inseritenis(novotenis) {
  const comando = `
    INSERT INTO tenis(nome,marca,cor,tamanho,preco,categoria,estoque)
               values (?, ?, ?, ?, ?, ?, ?, ?);
  `

  const [info] = await conection.query(comando, [novotenis.nome, novotenis.marca, novotenis.cor, novotenis.tamabho, novotenis.categoria, novotenis.estoque])
  return i
}