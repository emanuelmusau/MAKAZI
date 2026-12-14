import AuthService from "./authService";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "/api" : "https://api.makazi.app/api");

export async function apiRequest(
  path,
  { method = "GET", body } = {},
  retry = true,
) {
  const headers = { "Content-Type": "application/json" };
  const token = AuthService.getAccessToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      credentials: "include",
      headers,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch {
    return { success: false, message: "Could not reach the Makazi API" };
  }

  if (response.status === 401 && retry && token && !path.startsWith("/auth/")) {
    const refresh = await AuthService.refreshToken();
    if (refresh.success) return apiRequest(path, { method, body }, false);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    data = {
      success: false,
      message: "The server returned an invalid response",
    };
  }

  if (!response.ok)
    return {
      ...data,
      success: false,
      message: data.message || "Request failed",
    };
  return data;
}

export default apiRequest;
