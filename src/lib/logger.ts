import pino from "pino";

export const logger = pino({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  base: {
    service: "restaurant-retention-saas",
  },
  redact: ["phoneE164", "accessToken", "passwordHash", "AUTH_SECRET"],
});
