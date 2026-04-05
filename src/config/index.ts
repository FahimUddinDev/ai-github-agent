import dotenv from "dotenv";

dotenv.config();

function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue;

  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
}

export const config = {
  port: getEnv("PORT", "5000"),

  github: {
    token: getEnv("GITHUB_TOKEN", ""),
  },

  app: {
    env: getEnv("NODE_ENV", "development"),
  },
};
