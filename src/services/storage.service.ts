import { minio, minioBucket } from "../config/storage.ts";

export const storageService = {
  upload: async (key: string, buffer: Buffer): Promise<void> => {
    await minio.putObject(minioBucket, key, buffer);
  },
  download: async (key: string): Promise<unknown> => {
    return minio.getObject(minioBucket, key);
  },
  delete: async (key: string): Promise<void> => {
    await minio.removeObject(minioBucket, key);
  },
};
