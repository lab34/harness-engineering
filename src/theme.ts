const key = 'harness-theme';

function readTheme() {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

export function mountTheme(control: HTMLSelectElement) {
    const saved = readTheme();
    if (saved === 'light' || saved === 'dark') control.value = saved;

    const apply = () => {
        document.documentElement.dataset['theme'] = control.value;
    };
    apply();
    control.addEventListener('change', () => {
        apply();
        try {
            localStorage.setItem(key, control.value);
        } catch {
            // The chosen theme still applies when storage is disabled.
        }
    });
    const label = control.closest('label');
    if (label) label.hidden = false;
}
