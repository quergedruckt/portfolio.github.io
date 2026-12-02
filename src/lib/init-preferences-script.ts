// Runs inline in <head> before first paint so the saved theme and accent apply
// without a flash. Kept out of preferences.ts because that file is a client module.
// Keep the accent ids in sync with ACCENTS in preferences.ts.
export const initPreferencesScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('pref-theme');var a=localStorage.getItem('pref-accent');d.dataset.theme=t==='light'?'light':'dark';d.dataset.accent=/^(lime|orange|lavender|sky|pink)$/.test(a)?a:'lime'}catch(e){d.dataset.theme='dark';d.dataset.accent='lime'}})();`;
