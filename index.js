import { PORT } from "./src/config/index.config.js";
import { sq } from "./src/lib/index.lib.js";
import server from "./src/server.js";
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

  sq.sync({
    logging: false,
    force: false,
    alter: false,
  })
    .then(() => {
      console.log("Base de datos conectada correctamente");
    })
    .catch((err) => {
      console.log("Error en la conexión: ", err.message);
    });
});
