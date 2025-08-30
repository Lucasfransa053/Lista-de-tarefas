const { Router } = require("express");
const {
  getTarefas,
  getTarefa,
  postTarefa,
  updateTarefa,
  deleteTarefa,
} = require("../controladores/tarefa");

const router = Router();

router.get("/", getTarefas);
router.get("/:id", getTarefa);
router.post("/", postTarefa);
router.put("/:id", updateTarefa);
router.delete("/:id", deleteTarefa);

module.exports = router;
