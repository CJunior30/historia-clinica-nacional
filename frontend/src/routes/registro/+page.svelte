
<script>
  import { onMount } from "svelte";

  // Datos del formulario
  let nombre = "";
  let apellido = "";
  let cedula = "";
  let edad = "";
  let usuario = "";
  let contrasena = "";

</script>

<div class="container mt-5">
  <div class="row justify-content-center">
    <div class="col-md-6">
      <div class="card shadow-lg p-4">
        <h3 class="text-center mb-4">
          <i class="bi bi-person-plus-fill text-primary"></i> Registro de Usuario
        </h3>

        <form>
          <div class="mb-3">
            <label class="form-label">Nombre</label>
            <input type="text" class="form-control" bind:value={nombre} required />
          </div>

          <div class="mb-3">
            <label class="form-label">Apellido</label>
            <input type="text" class="form-control" bind:value={apellido} required />
          </div>

          <div class="mb-3">
            <label class="form-label">Cédula</label>
            <input type="text" class="form-control" bind:value={cedula} required />
          </div>

          <div class="mb-3">
            <label class="form-label">Edad</label>
            <input type="number" class="form-control" bind:value={edad} min="1" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Usuario</label>
            <input type="text" class="form-control" bind:value={usuario} required />
          </div>

          <div class="mb-3">
            <label class="form-label">Contraseña</label>
            <input type="password" class="form-control" bind:value={contrasena} required />
          </div>

          <button type="submit" class="btn btn-primary w-100">
            <i class="bi bi-save2"></i> Registrar
          </button>
        </form>
      </div>
    </div>
  </div>
</div>

<style>
  .card {
    border-radius: 1rem;
  }
</style>
