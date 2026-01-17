import { cookies } from "next/headers";

const SESSION_KEY = "finpilot_session";

export function setSession(userId: string) {
  cookies().set(SESSION_KEY, userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}

export function getSession() {
  return cookies().get(SESSION_KEY)?.value;
}

export function clearSession() {
  cookies().delete(SESSION_KEY);
}
