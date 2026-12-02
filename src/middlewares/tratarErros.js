// Recebe qualquer erro que aconteceu numa rota e escolhe o status certo.
// O codigo do erro aparece no terminal: e por ele que o "if" decide.

function tratarErros(err, req, res, next) {
  console.log("ERRO:", err.code, err.message);

  // H09 - Categoria informada nao existe
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    res.status(400).json({ erro: "A categoria informada nao existe" });
    return;
  }

  // H09 - Categoria tem tarefas vinculadas e nao pode ser apagada
  if (err.code === "ER_ROW_IS_REFERENCED_2") {
    res
      .status(409)
      .json({ erro: "A categoria tem tarefas e nao pode ser apagada" });
    return;
  }
  
  // B3 - Categoria com nome duplicado
  if (err.code === "ER_DUP_ENTRY") {
    res.status(409).json({ erro: "Ja existe uma categoria com esse nome" });
    return;
  }

  // B3 - JSON mal escrito enviado pelo cliente
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ erro: "O JSON enviado esta mal escrito" });
    return;
  }

  // Erro padrao (500) fora dos ifs
  res.status(500).json({ erro: "Erro interno no servidor" });
}

module.exports = tratarErros;