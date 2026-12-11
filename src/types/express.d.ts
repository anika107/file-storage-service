import express from "express";

declare global {
  namespace Express {
    interface Request {
      user: { ownerId: string };
      requestId?: string;
    }
  }
}
export {};
