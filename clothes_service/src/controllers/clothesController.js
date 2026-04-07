const clothesService = require("../services/clothesService");

async function getAll(req, res, next) {
  try {
    const data = await clothesService.getAll(req.query.q || "");
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const data = await clothesService.getById(req.params.id);
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const data = await clothesService.create(req.body);
    res.status(201).json({ data });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const data = await clothesService.update(req.params.id, req.body);
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update
};
