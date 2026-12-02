// CONTROLLER: recebe da rota, chama o service e devolve a resposta.

const categoriaService = require("../services/categoriaService");

// H07 - Listar todas as categorias
async function listar(req, res) {
  const categorias = await categoriaService.listarCategorias();
  res.status(200).json(categorias);
}

// H07 - Buscar categoria por ID
async function buscarPorId(req, res) {
  const categoria = await categoriaService.buscarCategoriaPorId(req.params.id);
  if (!categoria) {
    res.status(404).json({ erro: "Categoria nao encontrada" });
    return;
  }
  res.status(200).json(categoria);
}

// H07 - Cadastrar uma nova categoria
async function criar(req, res) {
  const erro = categoriaService.validarCategoria(req.body);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }
  const novaCategoria = await categoriaService.criarCategoria(req.body);
  res.status(201).json(novaCategoria);
}

// B2 - Alterar uma categoria (PUT)
async function atualizar(req, res) {
  const erro = categoriaService.validarCategoria(req.body);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }
  const categoriaAtualizada = await categoriaService.atualizarCategoria(
    req.params.id,
    req.body
  );
  if (!categoriaAtualizada) {
    res.status(404).json({ erro: "Categoria nao encontrada" });
    return;
  }
  res.status(200).json(categoriaAtualizada);
}

// H07 — Apagar uma categoria (DELETE)
async function deletar(req, res) {
  const apagou = await categoriaService.deletarCategoria(req.params.id);
  if (!apagou) {
    res.status(404).json({ erro: "Categoria nao encontrada" });
    return;
  }
  res.status(204).send();
}

module.exports = { 
  listar,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};