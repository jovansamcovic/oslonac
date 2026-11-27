import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";

import { routing } from "./src/i18n/routing";

const handleI18nRouting = createMiddleware(routing);

/**
 * Next 16: `middleware.ts` je preimenovan u `proxy.ts`.
 * Pored i18n rutiranja, upisuje user-agent u cookie da bi server
 * komponente znale da li je uređaj mobilni (vidi 6-shared/utils/getDeviceInfo).
 */
export default function proxy(request: NextRequest) {
  const response = handleI18nRouting(request);

  if (!request.cookies.has("cookie_string")) {
    const userAgent = request.headers.get("user-agent") || "";
    response.cookies.set("cookie_string", userAgent, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
