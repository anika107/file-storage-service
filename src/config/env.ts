const required = (key: string): string => {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
};

export const env = {
  port: process.env.PORT ?? "3000",
  databaseUrl: required("DATABASE_URL"),
  jwtSecret: required("JWT_SECRET"),
  minioEndpoint: required("MINIO_ENDPOINT"),
  minioAccessKey: required("MINIO_ACCESS_KEY"),
  minioSecretKey: required("MINIO_SECRET_KEY"),
  minioBucket: process.env.MINIO_BUCKET ?? "file-storage",
};
