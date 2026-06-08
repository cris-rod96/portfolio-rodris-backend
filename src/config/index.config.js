import "dotenv/config";

const {
  PORT = 3000,
  NODE_ENV = "development",
  DATABASE_URI_PROD,
  DATABASE_URI_DEV,
} = process.env;

const DEFAULT_OPTIONS = {
  logging: NODE_ENV === "production" ? false : console.log,
  native: false,
  dialect: "postgres",
};

const DATABASE_CONFIG = {
  URI: NODE_ENV === "production" ? DATABASE_URI_PROD : DATABASE_URI_DEV,
  OPTIONS:
    NODE_ENV === "development"
      ? DEFAULT_OPTIONS
      : {
          ...DEFAULT_OPTIONS,
          dialectOptions: { ssl: { require: true, rejectUnauthorized: false } },
        },
};

export { DATABASE_CONFIG, PORT, NODE_ENV };
