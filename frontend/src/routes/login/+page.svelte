<script>
  import { login } from "$lib/utils/paciente/auth.js";
  import { goto } from "$app/navigation";

  let usuario = "";
  let contrasena = "";
  let mensaje = "";

  async function iniciarSesion() {
    if (usuario === "" || contrasena === "") {
      mensaje = "Por favor, completa todos los campos.";
      return;
    }

    try {
      const data = await login(usuario, contrasena);
      mensaje = "Inicio de sesión exitoso ✅";

      // Redirigir al home o dashboard
      setTimeout(() => {
        goto("/"); // Puedes cambiar esta ruta más adelante
      }, 1000);
    } catch (err) {
      mensaje = "Error: credenciales incorrectas o servidor no disponible.";
    }
  }
</script>


<!-- Contenedor principal -->
<div class="container d-flex justify-content-center align-items-center vh-100">
  <div class="card shadow p-4" style="max-width: 400px; width: 100%;">
    <div class="text-center mb-4">
      <i class="bi bi-person-circle text-primary display-3"></i>
      <h4 class="mt-2">Iniciar Sesión</h4>
      <p class="text-muted small">Accede a tu cuenta del sistema</p>
    </div>

    <!-- Formulario -->
    <form on:submit|preventDefault={iniciarSesion}>
      <div class="mb-3">
        <label for="usuario" class="form-label">Usuario</label>
        <input
          type="text"
          id="usuario"
          class="form-control"
          placeholder="Ingresa tu usuario"
          bind:value={usuario}
        />
      </div>

      <div class="mb-3">
        <label for="contrasena" class="form-label">Contraseña</label>
        <input
          type="password"
          id="contrasena"
          class="form-control"
          placeholder="Ingresa tu contraseña"
          bind:value={contrasena}
        />
      </div>

      <button type="submit" class="btn btn-primary w-100 mb-3">
        <i class="bi bi-box-arrow-in-right me-2"></i> Ingresar
      </button>

      <div class="text-center">
        <a href="/" class="small text-decoration-none">¿Olvidaste tu contraseña?</a>
      </div>

      {#if mensaje}
        <div class="alert alert-info mt-3 py-2" role="alert">
          {mensaje}
        </div>
      {/if}
    </form>
  </div>
</div>
