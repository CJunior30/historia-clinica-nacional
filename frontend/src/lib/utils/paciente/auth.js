const API_URL = "http://localhost:8000"; // backend FastAPI

/**
 * Envía las credenciales al backend para autenticar el usuario.
 * Si las credenciales son correctas, devuelve el token JWT.
 */
export async function login(usuario, contrasena) {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ usuario, contrasena }),
    });

    if (!response.ok) {
      throw new Error("Credenciales incorrectas o error del servidor.");
    }

    const data = await response.json();

    // Guardamos el token JWT en localStorage
    localStorage.setItem("token", data.access_token);

    return data; // contiene el token y posiblemente el rol o usuario
  } catch (error) {
    console.error("Error en login:", error);
    throw error;
  }
}

/**
 * Cierra la sesión eliminando el token JWT del almacenamiento.
 */
export function logout() {
  localStorage.removeItem("token");
}

/**
 * Devuelve el token actual (si existe)
 */
export function getToken() {
  return localStorage.getItem("token");
}

/**
 * Verifica si el usuario está autenticado
 */
export function isAuthenticated() {
  return !!getToken();
}
