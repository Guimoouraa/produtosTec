import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET!;
export type TokenPayload = {
  sub: number;
  role: "USER" | "MODERATOR" | "ADMIN";
};

export const signToken = (payload: TokenPayload) =>
  jwt.sign(payload, SECRET, { expiresIn: "7d" });

export const verifyToken = (token: string): TokenPayload =>
  jwt.verify(token, SECRET) as TokenPayload;