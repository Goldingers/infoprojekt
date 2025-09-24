// Menü öffnen/schließen
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu-items');

    if (!toggle || !menu) return; // Sicherstellen, dass Elemente existieren

    toggle.addEventListener('click', () => {
        // Wenn sichtbar → verstecken, sonst anzeigen
        if (menu.style.maxHeight) {
            menu.style.maxHeight = null; // klappt zu
        } else {
            menu.style.maxHeight = menu.scrollHeight + "px"; // klappt auf
        }
    });
});
