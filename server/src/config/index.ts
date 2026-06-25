import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || "4000", 10),
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET as string,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET as string,
  corsOrigin: (process.env.CORS_ORIGIN || "http://localhost:5173").split(","),
  jwtExpiresIn: "15m",
  jwtRefreshExpiresIn: "7d",
  bcryptSaltRounds: 12,
};
