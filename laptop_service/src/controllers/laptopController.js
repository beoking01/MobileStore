const laptopService = require("../services/laptopService");

async function getAll(req, res, next) {
  try {
    const data = await laptopService.getAll(req.query.q || "");
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const data = await laptopService.getById(req.params.id);
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const data = await laptopService.create(req.body);
    res.status(201).json({ data });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const data = await laptopService.update(req.params.id, req.body);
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
