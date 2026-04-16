<script lang="ts">
  import { isAuthenticated, user, logout } from '$lib/stores/auth';
</script>

<section class="card">
  <h1 class="section-heading">Manage authentication with Supabase</h1>
  <p class="section-note">
    Register, login, and protect profile access with a clean Svelte UI connected to Supabase.
  </p>

  {#if $isAuthenticated}
    <p>Welcome back, <strong>{$user?.email}</strong>!</p>
    <p class="section-note">You can view your profile or logout below.</p>
    <div class="form-row">
      <a class="btn-primary" href="/profile">View Profile</a>
      <button class="btn-primary secondary" type="button" onclick={logout}>Logout</button>
    </div>
  {:else}
    <div class="form-row">
      <a class="btn-primary" href="/login">Login</a>
      <a class="btn-primary" href="/register">Register</a>
    </div>
  {/if}
</section>
