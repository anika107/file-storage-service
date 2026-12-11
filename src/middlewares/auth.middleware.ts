import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export function authenticate(request: Request, response: Response, next: NextFunction): void {
  const token = request.headers.authorization?.split(" ")[1];
  if (!token) {
    response.status(401).json({ error: "Missing bearer token" });
    return;
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET ?? "") as { ownerId: string };
  request.user = { ownerId: decoded.ownerId };
  next();
}
export default authenticate;
