<script lang="ts">
  import favicon from '$lib/assets/favicon.svg';
  import { isAuthenticated, user, logout } from '$lib/stores/auth';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>UfyAuth</title>
</svelte:head>

<div class="app-shell">
  <header class="topbar">
    <div class="brand">
      <span class="brand-mark">🔐</span>
      <div>
        <p class="brand-label">UfyAuth</p>
        <small>Supabase authentication demo</small>
      </div>
    </div>

    <nav class="nav-links">
      <a href="/">Home</a>
      {#if $isAuthenticated}
        <a href="/profile">Profile</a>
        <button type="button" class="secondary" onclick={logout}>Logout</button>
      {:else}
        <a href="/login">Login</a>
        <a href="/register">Register</a>
      {/if}
    </nav>
  </header>

  <main class="page-container">
    {@render children()}
  </main>
</div>

<style global>
  :root {
    color-scheme: dark;
    color: #f8fafc;
    background: radial-gradient(circle at top, #2f3e6a 0%, #141a29 55%);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    min-height: 100%;
  }

  body {
    background: radial-gradient(circle at top, rgba(59, 130, 246, 0.18), transparent 35%),
      linear-gradient(180deg, #0f172a 0%, #020617 100%);
  }

  a {
    color: #7dd3fc;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
  }

  button {
    cursor: pointer;
  }

  .app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.25rem 1.5rem;
    background: rgba(15, 23, 42, 0.8);
    border-bottom: 1px solid rgba(148, 163, 184, 0.16);
    backdrop-filter: blur(14px);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.9rem;
  }

  .brand-mark {
    display: inline-flex;
    width: 2.75rem;
    height: 2.75rem;
    align-items: center;
    justify-content: center;
    border-radius: 0.9rem;
    background: rgba(59, 130, 246, 0.16);
    font-size: 1.4rem;
  }

  .brand-label {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #e2e8f0;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    flex-wrap: wrap;
  }

  .nav-links a,
  .nav-links button {
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 0.75rem;
    padding: 0.7rem 1.05rem;
    background: rgba(15, 23, 42, 0.9);
    color: #e2e8f0;
    transition: background 0.2s ease, transform 0.2s ease;
  }

  .nav-links a:hover,
  .nav-links button:hover {
    background: rgba(59, 130, 246, 0.2);
  }

  .secondary {
    background: rgba(244, 63, 94, 0.15);
    color: #fda4af;
  }

  .page-container {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 2.5rem 1.5rem 3rem;
    max-width: 100rem;
    width: 100%;
    margin: 0 auto;
  }

  .card {
    width: min(100%, 38rem);
    background: rgba(15, 23, 42, 0.88);
    border: 1px solid rgba(148, 163, 184, 0.16);
    border-radius: 1.5rem;
    box-shadow: 0 24px 90px rgba(15, 23, 42, 0.24);
    padding: 2rem;
    backdrop-filter: blur(18px);
  }

  .section-heading {
    margin: 0 0 1.25rem;
    color: #e2e8f0;
    font-size: clamp(2rem, 3vw, 2.6rem);
    line-height: 1.05;
  }

  .section-note {
    color: #94a3b8;
    margin: 0 0 1.85rem;
    font-size: 0.97rem;
  }

  .form-row {
    display: grid;
    gap: 0.85rem;
    margin-bottom: 1.35rem;
  }

  label {
    display: block;
    color: #cbd5e1;
    margin-bottom: 0.45rem;
    font-size: 0.95rem;
  }

  input {
    width: 100%;
    padding: 0.95rem 1rem;
    border-radius: 0.95rem;
    border: 1px solid rgba(148, 163, 184, 0.18);
    background: rgba(15, 23, 42, 0.9);
    color: #f8fafc;
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  input:focus {
    border-color: #7dd3fc;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.12);
  }

  .btn-primary {
    width: 100%;
    border: none;
    padding: 0.95rem 1rem;
    border-radius: 0.95rem;
    background: linear-gradient(135deg, #38bdf8, #2563eb);
    color: #fff;
    font-weight: 700;
    letter-spacing: 0.02em;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .btn-primary:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 18px 40px rgba(59, 130, 246, 0.22);
  }

  button:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .message {
    margin: 1rem 0 0;
    padding: 0.9rem 1rem;
    border-radius: 0.95rem;
    line-height: 1.5;
  }

  .message.error {
    background: rgba(248, 113, 113, 0.12);
    color: #fecdd3;
    border: 1px solid rgba(248, 113, 113, 0.2);
  }

  .message.success {
    background: rgba(52, 211, 153, 0.12);
    color: #a7f3d0;
    border: 1px solid rgba(52, 211, 153, 0.2);
  }

  .inline-link {
    display: inline-flex;
    gap: 0.35rem;
    color: #7dd3fc;
  }
</style>
