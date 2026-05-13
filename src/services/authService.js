const API_URL = "http://localhost:8080/api/auth";

export const authService = {
  register: async (data) => {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Erro ao cadastrar");
    }

    const result = await response.json();
    localStorage.setItem("token", result.token);
    localStorage.setItem("user", JSON.stringify(result));
    return result;
  },

  login: async (data) => {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Erro ao fazer login");
    }

    const result = await response.json();
    localStorage.setItem("token", result.token);
    localStorage.setItem("user", JSON.stringify(result));
    return result;
  },

  getProfile: async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Token não encontrado. Faça login novamente.");
    }

    const response = await fetch(`${API_URL}/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Erro ao obter perfil");
    }

    return await response.json();
  },

  updateProfile: async (data, avatarFile) => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Token não encontrado. Faça login novamente.");
    }

    if (avatarFile) {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("phone", data.phone || "");
      formData.append("bio", data.bio || "");
      formData.append("avatarFile", avatarFile);

      const response = await fetch(`${API_URL}/me`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Erro ao atualizar perfil");
      }

      const result = await response.json();
      localStorage.setItem("user", JSON.stringify(result));
      return result;
    }

    const response = await fetch(`${API_URL}/me`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Erro ao atualizar perfil");
    }

    const result = await response.json();
    localStorage.setItem("user", JSON.stringify(result));
    return result;
  },

  deleteAccount: async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("Token não encontrado. Faça login novamente.");
    }

    const response = await fetch(`${API_URL}/me`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Erro ao deletar conta");
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getToken: () => {
    return localStorage.getItem("token");
  },

  getUser: () => {
    const user = localStorage.getItem("user");
    try {
      return user ? JSON.parse(user) : null;
    } catch (e) {
      return null;
    }
  },

  isLoggedIn: () => {
    return !!localStorage.getItem("token");
  },
};
