// API base URL
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "/api" : "https://api.makazi.app/api");

// API Service class for all authentication requests
class AuthService {
  // Signup
  static async signup(
    fullname,
    email,
    password,
    confirmPassword,
    role,
    company = "",
  ) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname,
          email,
          password,
          confirmPassword,
          role,
          company: role === "landlord" ? company : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      // Store tokens in localStorage
      if (data.tokens) {
        this.setTokens(data.tokens);
      }

      return {
        success: true,
        user: data.user,
        message: data.message,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Signup failed",
        errors: error.errors || {},
      };
    }
  }

  // Login
  static async login(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store tokens in localStorage
      if (data.tokens) {
        this.setTokens(data.tokens);
      }

      return {
        success: true,
        user: data.user,
        message: data.message,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Login failed",
      };
    }
  }

  // Get current user profile
  static async getProfile() {
    try {
      const token = this.getAccessToken();

      if (!token) {
        throw new Error("No authentication token found");
      }

      const response = await fetch(`${API_BASE_URL}/auth/profile`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch profile");
      }

      return {
        success: true,
        user: data.user,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Failed to fetch profile",
      };
    }
  }

  // Refresh access token
  static async refreshToken() {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        // Clear tokens if refresh fails
        this.logout();
        throw new Error(data.message || "Token refresh failed");
      }

      // Store new access token
      if (data.tokens?.accessToken) {
        localStorage.setItem("accessToken", data.tokens.accessToken);
      }

      return {
        success: true,
        tokens: data.tokens,
      };
    } catch (error) {
      this.logout();
      return {
        success: false,
        message: error.message || "Token refresh failed",
      };
    }
  }

  // Logout
  static logout() {
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
  }

  // Token management
  static setTokens(tokens) {
    if (tokens.accessToken) {
      sessionStorage.setItem("accessToken", tokens.accessToken);
    }
    if (tokens.refreshToken) {
      sessionStorage.setItem("refreshToken", tokens.refreshToken);
    }
  }

  static getAccessToken() {
    return sessionStorage.getItem("accessToken");
  }

  static getRefreshToken() {
    return sessionStorage.getItem("refreshToken");
  }

  static isAuthenticated() {
    return !!this.getAccessToken();
  }

  // Decode JWT token (basic implementation - for production use jwt-decode library)
  static decodeToken(token) {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join(""),
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error("Error decoding token:", error);
      return null;
    }
  }

  static isTokenExpired(token) {
    if (!token) return true;
    const decoded = this.decodeToken(token);
    if (!decoded || !decoded.exp) return true;
    return Date.now() >= decoded.exp * 1000;
  }
}

export default AuthService;
