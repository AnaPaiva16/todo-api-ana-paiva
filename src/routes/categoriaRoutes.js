// ROTA: recebe a requisicao HTTP e chama o controller.

const express = require("express");
const categoriaController = require("../controllers/categoriaController");
const validarId = require("../middlewares/validarId");

const router = express.Router();

// H07 - Listar todas as categorias
router.get("/", categoriaController.listar);
// H07 - Buscar categoria por ID
router.get("/:id", validarId, categoriaController.buscarPorId);
// H07 - Cadastrar nova categoria
router.post("/", categoriaController.criar);
// B2 - Atualizar categoria (PUT ou PATCH)
router.put("/:id", validarId, categoriaController.atualizar);
// H07 - Apagar uma categoria (DELETE)
router.delete("/:id", validarId, categoriaController.deletar);

module.exports = router;