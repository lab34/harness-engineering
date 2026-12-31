import { sessionContent, sessionNodes } from './session-content.ts';
import { paperPdf, type Language } from './site-content.ts';

export function renderSession(language: Language) {
    const t = sessionContent[language];
    return `<section class="wrap section" id="session-tree" aria-labelledby="session-tree-title">
        <div class="section-head"><h2 id="session-tree-title">${t.title}</h2><p>${t.intro}</p></div>
        <div class="session-demo" data-session data-branch="trim" data-file="trim" data-conversation-label="${t.active}" data-file-label="${t.file}">
            <div class="session-map">
                <h3>${t.conversation}</h3>
                <div class="session-nodes">
                    ${sessionNodes
                        .map(({ id }, index) => {
                            const [title, description] = t.nodes[id];
                            return `${index === 1 ? treeLines : ''}<a id="session-${id}" class="session-node" data-branch-node="${id}" href="#session-${id}">
                            <strong data-node-title>${title}</strong><span>${description}</span>
                        </a>`;
                        })
                        .join('')}
                </div>
            </div>
            <div class="session-files">
                <h3>${t.workspace} <code>label.ts</code></h3>
                <ul class="session-versions">${sessionNodes
                    .map(
                        ({ id, code }) => `<li data-file-state="${id}">
                    <strong data-version-title>${t.nodes[id][2]}</strong>
                    <pre><code>${code}</code></pre>
                </li>`,
                    )
                    .join('')}</ul>
                <div class="session-actions" hidden>
                    <button type="button" class="session-apply" data-apply>${t.apply}</button>
                    <button type="button" data-restore>${t.restore}</button>
                </div>
            </div>
            <p class="session-help">${t.simulation}</p>
            <p class="sr-only" role="status" data-session-status hidden></p>
        </div>
        <dl class="session-concepts">${t.concepts.map(([title, detail]) => `<div><dt>${title}</dt><dd>${detail}</dd></div>`).join('')}</dl>
        <h3 class="groups-title">${t.evidenceTitle}</h3>
        <ul class="session-evidence">${t.evidence.map(([name, description, page, section]) => `<li><strong>${name}</strong> <span>${description}</span> <a class="reference" href="${paperPdf}#page=${String(page)}">${section}</a></li>`).join('')}</ul>
    </section>`;
}

const treeLines = `<svg class="session-lines" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true">
    <path d="M200 1V24H100V47M200 24H300V47" />
    <path data-left-edge d="M200 1V24H100V47" />
    <path data-right-edge d="M200 1V24H300V47" />
</svg>`;
