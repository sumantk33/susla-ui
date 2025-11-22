import { COOKIE_KEYS } from "@/constants";
import Cookies from "universal-cookie";

/**
 * A utility class for managing browser cookies.
 * NOTE: works only on client-side
 */
class CookieUtils {
  /**
   * Retrieves the value of a cookie by its name.
   *
   * @param {string} name - The name of the cookie to retrieve.
   * @returns {string | null} The cookie value if found, otherwise `null`.
   */
  static getCookie(name: string): string | null {
    const cookies = new Cookies();
    return cookies.get(name) ?? null;
  }

  /**
   * Sets a cookie with a specified name and value.
   *
   * @param {string} name - The name of the cookie to set.
   * @param {string | object} value - The value to store in the cookie. Can be a string or an object.
   * @param {boolean} [isSessionCookie=false] - If `true`, the cookie will be a session cookie (expires when the browser is closed).
   *                                           If `false`, the cookie will persist for one day.
   */
  static setCookie(
    name: string,
    value: string | object,
    isSessionCookie: boolean = false
  ): void {
    const cookies = new Cookies();

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 1);

    cookies.set(name, value, {
      path: "/",
      ...(!isSessionCookie && { expires: expiryDate }),
    });
  }

  /**
   * Deletes a cookie by setting its expiration date to the past.
   *
   * @param {string} name - The name of the cookie to delete.
   */
  static deleteCookie(name: string): void {
    const cookies = new Cookies();
    cookies.set(name, "", { path: "/", expires: new Date(0) });
  }
}

function getToken(cookieKey?: string): string | null {
  return CookieUtils.getCookie(cookieKey ?? COOKIE_KEYS.TOKEN);
}

export { CookieUtils, getToken };
