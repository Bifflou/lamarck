// Partagé entre le serveur (script inline du layout) et le bouton de thème (client).
export const THEME_KEY = "lamarck-theme";

/** Script inline exécuté avant l'affichage : applique le thème mémorisé, sans flash. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}})();`;
