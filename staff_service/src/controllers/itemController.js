const itemService = require("../services/itemService");

async function listItems(req, res, next) {
  try {
    const data = await itemService.listItems();
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

async function addItem(req, res, next) {
  try {
    const data = await itemService.addItem(req.user.id, req.body);
    res.status(201).json({ data });
  } catch (error) {
    next(error);
  }
}

async function updateItem(req, res, next) {
  try {
    const data = await itemService.updateItem(req.user.id, req.params.id, req.body);
    res.json({ data });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listItems,
  addItem,
  updateItem
};
