import { mountComparison } from './comparison';
import { mountSession } from './session-tree';
import { mountLoop } from './walkthrough';
import { mountTheme } from './theme';

for (const walkthrough of document.querySelectorAll<HTMLElement>('[data-loop]')) {
    mountLoop(walkthrough);
}

const session = document.querySelector<HTMLElement>('[data-session]');
if (session) mountSession(session);

const theme = document.querySelector('#theme');
if (theme instanceof HTMLSelectElement) mountTheme(theme);

for (const column of document.querySelectorAll<HTMLElement>('[data-compare]')) {
    mountComparison(column);
}

const language = document.querySelector('[data-locale]');
if (language instanceof HTMLAnchorElement) {
    language.addEventListener('click', () => {
        language.hash = location.hash;
    });
}
