import { nextStep, stepFromHash } from './lib/steps';

export function mountLoop(panel: HTMLElement) {
    const steps = Array.from(panel.querySelectorAll<HTMLElement>('[data-step]'));
    const output = panel.querySelector<HTMLElement>('[data-event]');
    const controls = panel.querySelector<HTMLElement>('.step-controls');
    const previous = panel.querySelector<HTMLButtonElement>('[data-prev]');
    const next = panel.querySelector<HTMLButtonElement>('[data-next]');
    if (!output || !controls || !previous || !next || !steps.length) return;

    const last = steps.length - 1;
    const ids = steps.map((step) => step.id);
    let active = 0;
    const show = (index: number) => {
        const step = steps[index];
        if (!step) return;
        active = index;
        panel.dataset['active'] = step.dataset['phase'] ?? 'request';
        output.textContent = step.dataset['eventText'] ?? '';
        previous.setAttribute('aria-disabled', String(index === 0));
        next.textContent =
            (index === last ? next.dataset['restart'] : next.dataset['original']) ?? '';
        for (const [position, item] of steps.entries()) {
            const link = item.querySelector('a');
            if (position === index) link?.setAttribute('aria-current', 'step');
            else link?.removeAttribute('aria-current');
        }
    };

    const navigate = (index: number) => {
        const step = steps[index];
        if (!step) return;
        panel.dataset['animate'] = '';
        show(index);
        history.replaceState(null, '', '#' + step.id);
    };

    for (const [index, step] of steps.entries()) {
        step.querySelector('a')?.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigate(index);
        });
    }

    const readHash = () => {
        const index = stepFromHash(ids, location.hash);
        if (index === undefined) return;
        const scenario = panel.closest('details');
        if (scenario) scenario.open = true;
        show(index);
    };
    show(0);
    readHash();
    window.addEventListener('hashchange', readHash);
    previous.addEventListener('click', () => {
        navigate(active - 1);
    });
    next.addEventListener('click', () => {
        navigate(nextStep(active, last));
    });
    controls.hidden = false;
    panel.dataset['enhanced'] = '';
}
