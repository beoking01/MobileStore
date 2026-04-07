const app = require("./app");
const { port } = require("./config");

app.listen(port, () => {
  console.log(`API Gateway running on port ${port}`);
});
