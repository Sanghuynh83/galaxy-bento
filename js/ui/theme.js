export function initTheme() {
    // Default to Light Mode (no data-theme attribute needed as :root is light)
    // But we can check localStorage if we wanted persistence (skipping for now as per request)

    const toggleBtn = document.getElementById('theme-btn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);

        // Update Icon
        const icon = toggleBtn.querySelector('i');
        if (newTheme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}
