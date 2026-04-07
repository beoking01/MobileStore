const express = require("express");
const {
  createProxyMiddleware,
  fixRequestBody
} = require("http-proxy-middleware");
const config = require("../config");

const router = express.Router();

const createProxy = (target, rewritePath) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    on: {
      proxyReq: fixRequestBody
    },
    pathRewrite: rewritePath
      ? (path) => rewritePath(path)
      : undefined,
    proxyTimeout: 10000
  });

router.get("/health", (req, res) => {
  res.json({
    service: "api_gateway",
    status: "ok"
  });
});

router.use(
  "/api/customer",
  createProxy(config.services.customer)
);
router.use(
  "/api/staff",
  createProxy(config.services.staff)
);
router.use(
  "/api/laptops",
  createProxy(config.services.laptop, (path) => `/laptops${path}`)
);
router.use(
  "/api/mobiles",
  createProxy(config.services.mobile, (path) => `/mobiles${path}`)
);
router.use(
  "/api/clothes",
  createProxy(config.services.clothes, (path) => `/clothes${path}`)
);

module.exports = router;
