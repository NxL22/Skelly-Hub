// =============================================================================
// DB CONFIG (SIN CAMBIOS FUNCIONALES)
// =============================================================================

import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const DB_PASSWORD =
  process.env.PASSWORD_PG || process.env.DB_PASSWORD || process.env.PGPASSWORD;

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USERNAME,
  DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT || "postgres",
    port: process.env.DB_PORT || 5432,
    logging: false,
  }
);

export default sequelize;
