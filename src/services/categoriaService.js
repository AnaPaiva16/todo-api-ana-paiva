// SERVICE: a logica de Categoria e o SQL que vai para o banco.

const { db } = require("../config/db");

// H07 - Listar todas as categorias
async function listarCategorias() {
  const [linhas] = await db.query("SELECT * FROM categorias");
  return linhas;
}

// H07 - Buscar categoria por ID
async function buscarCategoriaPorId(id) {
  const [linhas] = await db.query("SELECT * FROM categorias WHERE id = ?", [
    id,
  ]);
  return linhas[0];
}

// H07 - Validação dos dados da categoria
function validarCategoria(dados) {
  if (!dados || !dados.nome) return "O nome e obrigatorio";
  return null;
}

// H07 - Cadastrar nova categoria
async function criarCategoria(dados) {
  const [resultado] = await db.query(
    "INSERT INTO categorias (nome) VALUES (?)",
    [dados.nome]
  );
  return await buscarCategoriaPorId(resultado.insertId);
}

// B2 - Alterar uma categoria (PUT)
async function atualizarCategoria(id, dados) {
  const [resultado] = await db.query(
    "UPDATE categorias SET nome = ? WHERE id = ?",
    [dados.nome, id]
  );
  if (resultado.affectedRows === 0) return null;
  return await buscarCategoriaPorId(id);
}

// H07 - Apagar uma categoria (DELETE)
async function deletarCategoria(id) {
  const [resultado] = await db.query("DELETE FROM categorias WHERE id = ?", [
    id,
  ]);
  return resultado.affectedRows > 0;
}

module.exports = {
  validarCategoria,
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  atualizarCategoria,
  deletarCategoria,
};