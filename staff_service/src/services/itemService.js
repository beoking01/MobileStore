const axios = require("axios");
const config = require("../config");
const itemAuditRepository = require("../repositories/itemAuditRepository");

function normalizeType(payload = {}) {
  return String(payload.type || payload.itemType || payload.productType || "").toLowerCase();
}

function resolveService(type) {
  const normalizedType = String(type || "").toLowerCase();

  if (normalizedType === "laptop") {
    return {
      baseUrl: config.services.laptop,
      resource: "laptops"
    };
  }

  if (normalizedType === "mobile") {
    return {
      baseUrl: config.services.mobile,
      resource: "mobiles"
    };
  }

  if (normalizedType === "clothes") {
    return {
      baseUrl: config.services.clothes,
      resource: "clothes"
    };
  }

  const error = new Error("type must be laptop, mobile, or clothes");
  error.status = 400;
  throw error;
}

async function listItems() {
  const [laptopsResponse, mobilesResponse, clothesResponse] = await Promise.all([
    axios.get(`${config.services.laptop}/laptops`),
    axios.get(`${config.services.mobile}/mobiles`),
    axios.get(`${config.services.clothes}/clothes`)
  ]);

  return {
    laptops: laptopsResponse.data.data.map((item) => ({
      ...item,
      type: "laptop",
      itemType: "laptop",
      productType: "laptop"
    })),
    mobiles: mobilesResponse.data.data.map((item) => ({
      ...item,
      type: "mobile",
      itemType: "mobile",
      productType: "mobile"
    })),
    clothes: clothesResponse.data.data.map((item) => ({
      ...item,
      type: "clothes",
      itemType: "clothes",
      productType: "clothes"
    })),
    audits: await itemAuditRepository.findRecent()
  };
}

async function addItem(staffId, payload) {
  const itemType = normalizeType(payload);
  const { type, itemType: ignoredItemType, productType, ...itemPayload } = payload;
  const { baseUrl, resource } = resolveService(itemType);
  const response = await axios.post(`${baseUrl}/${resource}`, itemPayload);
  const createdItem = response.data.data;

  await itemAuditRepository.createAudit({
    staffId,
    itemType,
    itemId: createdItem.id,
    itemName: createdItem.name,
    action: "CREATE"
  });

  return createdItem;
}

async function updateItem(staffId, itemId, payload) {
  const itemType = normalizeType(payload);
  const { type, itemType: ignoredItemType, productType, ...itemPayload } = payload;
  const { baseUrl, resource } = resolveService(itemType);
  const response = await axios.put(`${baseUrl}/${resource}/${itemId}`, itemPayload);
  const updatedItem = response.data.data;

  await itemAuditRepository.createAudit({
    staffId,
    itemType,
    itemId: updatedItem.id,
    itemName: updatedItem.name,
    action: "UPDATE"
  });

  return updatedItem;
}

module.exports = {
  listItems,
  addItem,
  updateItem
};
