export function mountComparison(column: HTMLElement) {
    const select = column.querySelector('select');
    const fields = column.querySelectorAll('[data-comparison-field]');
    const name = column.querySelector('[data-comparison-name]');
    const link = column.querySelector<HTMLAnchorElement>('[data-profile-link]');
    if (!select || !name || !link) return;

    select.addEventListener('change', () => {
        const profile = document.getElementById(select.value);
        if (!profile?.hasAttribute('data-profile')) return;
        const values = profile.querySelectorAll('[data-field]');
        for (const [index, field] of fields.entries()) {
            field.textContent = values[index]?.textContent ?? '';
        }
        name.textContent = profile.querySelector('[data-name]')?.textContent ?? '';
        link.hash = profile.id;
    });

    const label = select.closest('label');
    if (label) label.hidden = false;
    name.classList.add('sr-only');
}
