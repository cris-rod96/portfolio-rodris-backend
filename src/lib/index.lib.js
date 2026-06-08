import { Sequelize } from "sequelize";
import { DATABASE_CONFIG } from "../config/index.config.js";

const sq = new Sequelize(DATABASE_CONFIG.URI, DATABASE_CONFIG.OPTIONS);

export { sq };
