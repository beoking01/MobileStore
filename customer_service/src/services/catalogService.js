const axios = require("axios");
const config = require("../config");

async function fetchAllProducts(query = "") {
  const params = query ? { q: query } : {};
  const [laptopsResponse, mobilesResponse, clothesResponse] = await Promise.all([
    axios.get(`${config.services.laptop}/laptops`, { params }),
    axios.get(`${config.services.mobile}/mobiles`, { params }),
    axios.get(`${config.services.clothes}/clothes`, { params })
  ]);

  const laptops = laptopsResponse.data.data.map((item) => ({
    ...item,
    type: "laptop",
    productType: "laptop"
  }));
  const mobiles = mobilesResponse.data.data.map((item) => ({
    ...item,
    type: "mobile",
    productType: "mobile"
  }));
  const clothes = clothesResponse.data.data.map((item) => ({
    ...item,
    type: "clothes",
    productType: "clothes"
  }));

  return [...laptops, ...mobiles, ...clothes];
}

async function fetchProductByTypeAndId(productType, productId) {
  let baseUrl, resource;
  if (productType === "laptop") {
    baseUrl = config.services.laptop;
    resource = "laptops";
  } else if (productType === "mobile") {
    baseUrl = config.services.mobile;
    resource = "mobiles";
  } else if (productType === "clothes") {
    baseUrl = config.services.clothes;
    resource = "clothes";
  }
  const response = await axios.get(`${baseUrl}/${resource}/${productId}`);

  return response.data.data;
}

module.exports = {
  fetchAllProducts,
  fetchProductByTypeAndId
};
