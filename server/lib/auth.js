import { createHmac, timingSafeEqual } from "node:crypto";
import { prisma } from "./prisma.js";

export const SESSION_COOKIE_NAME = "internflow_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getSecret() {
  return process.env.AUTH_SECRET || "internflow-local-dev-secret-change-in-production";
}

function base64UrlEncode(input) {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input) {
  return Buffer.from(input, "base64url").toString("utf8");
}

export function signSessionToken(payload) {
  const data = {
    ...payload,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = base64UrlEncode(JSON.stringify(data));
  const sig = createHmac("sha256", getSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const expectedSig = createHmac("sha256", getSecret()).update(encoded).digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(encoded));
    if (!parsed?.id || !parsed?.exp || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function setSessionCookie(res, user) {
  const token = signSessionToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_TTL_MS,
    path: "/",
  });
}

export function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE_NAME, { path: "/" });
}

export async function getSessionUser(req) {
  const token = req.cookies?.[SESSION_COOKIE_NAME];
  const decoded = verifySessionToken(token);
  if (!decoded) return null;

  const user = await prisma.user.findUnique({
    where: { id: decoded.id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      image: true,
      rollNumber: true,
      branch: true,
      semester: true,
      institution: true,
    },
  });

  return user;
}

export async function requireAuth(req, res, next) {
  try {
    const user = await getSessionUser(req);
    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized. Please sign in.", error: "Unauthorized. Please sign in." });
    }
    req.user = user;
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    return res.status(500).json({ success: false, message: "Authentication check failed." });
  }
}

export function requireRole(allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: insufficient permissions for this action.",
        error: "Forbidden: insufficient permissions for this action.",
      });
    }
    next();
  };
}
