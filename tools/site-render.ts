import {
    authors,
    content,
    paper,
    paperPdf,
    paperTitle,
    priorities,
    systems,
    type Language,
} from './site-content.ts';

type Copy = (typeof content)[Language];
type System = (typeof systems)[number];

const sectionIds = ['loop', 'anatomy', 'harnesses'];

function svg(t: Copy) {
    const [developer, harness, model, repository, runtime] = t.diagram;
    return `<svg class="loop-map" viewBox="0 0 640 305" aria-hidden="true">
        <path class="wire" data-wire="request" d="M172 99H222"/>
        <path class="wire" data-wire="model" d="M418 99H468"/>
        <path class="wire" data-wire="repo" d="M320 148V204"/>
        <path class="arrow" d="m212 93 7 6-7 6m246-12 7 6-7 6m-151 89 6 7 6-7"/>
        <circle class="signal" data-signal="request" cx="172" cy="99" r="5"/>
        <circle class="signal" data-signal="model" cx="418" cy="99" r="5"/>
        <circle class="signal" data-signal="repo" cx="320" cy="148" r="5"/>
        <g class="map-node" data-node="developer">
            <rect x="22" y="58" width="150" height="82" rx="14"/>
            <path d="m84 79-6 7 6 7m19-14 6 7-6 7m-6-15-6 16"/>
            <text x="97" y="117">${developer}</text>
        </g>
        <g class="map-node hub" data-node="harness">
            <rect x="222" y="50" width="196" height="98" rx="15"/>
            <path d="M309 68v16m22-16v16m-22-8h22"/>
            <text x="320" y="106">${harness}</text>
            <text class="map-note" x="320" y="128">${runtime}</text>
        </g>
        <g class="map-node" data-node="model">
            <rect x="468" y="58" width="150" height="82" rx="14"/>
            <path d="M543 73v26m-13-13h26m-22-9 18 18m0-18-18 18"/>
            <text x="543" y="117">${model}</text>
        </g>
        <g class="map-node" data-node="repository">
            <rect x="242" y="204" width="156" height="77" rx="14"/>
            <path d="M306 225h11l4 4h13v13h-28z"/>
            <text x="320" y="263">${repository}</text>
        </g>
    </svg>`;
}

function header(t: Copy, language: Language) {
    const other = language === 'fr' ? 'en' : 'fr';
    return `<a class="skip" href="#content">${t.skip}</a>
        <header class="masthead">
            <div class="wrap head-inner">
                <a class="wordmark" href="#content">
                    <img src="/favicon.svg" width="31" height="31" alt="" />
                    <span>Harness Engineering</span>
                </a>
                <nav aria-label="Sections">${t.nav.map((label, index) => `<a href="#${sectionIds[index] ?? 'content'}">${label}</a>`).join('')}</nav>
                <div class="preferences">
                    <a class="locale" data-locale href="/${other}/" hreflang="${other}" lang="${other}">${other === 'en' ? 'English' : 'Français'}</a>
                    <label class="theme" hidden>
                        <span class="sr-only">${t.theme}</span>
                        <select id="theme" aria-label="${t.theme}">${t.themes.map((label, index) => `<option value="${['system', 'light', 'dark'][index] ?? 'system'}">${label}</option>`).join('')}</select>
                    </label>
                </div>
            </div>
        </header>`;
}

function hero(t: Copy) {
    return `<section class="hero wrap" aria-labelledby="page-title">
        <div>
            <h1 id="page-title">${t.title[0]}<br /><em>${t.title[1]}</em></h1>
            <p class="lead">${t.description}</p>
        </div>
        <aside class="credit">
            <p><a class="paper-id" href="${paper}">arXiv:2609.00006v1</a></p>
            <p>${t.citationPrefix} <strong>${authors}</strong>.</p>
            <a class="text-link" href="${paper}">${t.citeLink} <span aria-hidden="true">↗</span></a>
        </aside>
    </section>`;
}

function loop(t: Copy) {
    return `<section class="wrap section" id="loop" aria-labelledby="loop-title">
        <div class="section-head">
            <h2 id="loop-title">${t.loopTitle}</h2><p>${t.loopIntro}</p>
        </div>
        <div class="lab" data-loop data-active="0">
            <div class="visual-panel">
                <div class="example"><span aria-hidden="true">›</span> ${t.example}</div>
                ${svg(t)}
                <p class="log" role="status"><span class="log-dot" aria-hidden="true"></span><span data-event>${t.steps[0][2]}</span></p>
            </div>
            <div class="step-panel">
                <ol class="steps">
                    ${t.steps
                        .map(
                            (
                                [title, detail, event],
                                index,
                            ) => `<li id="step-${String(index + 1)}" data-step data-event-text="${event}">
                        <a class="step-link" href="#step-${String(index + 1)}">
                            <span class="step-number" aria-hidden="true">0${String(index + 1)}</span>
                            <span><strong>${title}</strong><span class="step-detail">${detail}</span></span>
                        </a>
                    </li>`,
                        )
                        .join('')}
                </ol>
                <div class="step-controls" hidden>
                    <button class="back" type="button" data-prev aria-label="${t.previous}">←</button>
                    <button class="forward" type="button" data-next data-restart="${t.restart}" data-original="${t.next}">${t.next}</button>
                </div>
            </div>
        </div>
    </section>`;
}

function anatomy(t: Copy) {
    return `<section class="wrap section" id="anatomy" aria-labelledby="anatomy-title">
        <div class="section-head"><h2 id="anatomy-title">${t.anatomyTitle}</h2><p>${t.anatomyIntro}</p></div>
        <ol class="anatomy-grid">
            ${t.anatomy.map(([title, detail]) => `<li><h3>${title}</h3><p>${detail}</p></li>`).join('')}
        </ol>
    </section>`;
}

function sourceReference(system: System) {
    const [page, label] = system.reference;
    return `<a class="reference" href="${paperPdf}#page=${String(page)}">${label}</a>`;
}

function profile(t: Copy, language: Language, system: System) {
    const [signature, operation, tradeoff] = system[language];
    return `<article class="profile" id="${system.id}" data-profile>
        <p class="signature" data-field>${signature}</p>
        <h4 data-name>${system.name}</h4>
        <p data-field>${operation}</p>
        <div class="profile-end"><p><strong>${t.fields[2]}</strong> <span data-field>${tradeoff}</span></p>${sourceReference(system)}</div>
    </article>`;
}

const featured = systems.slice(0, priorities);

function comparisonColumn(t: Copy, language: Language, index: 0 | 1) {
    const system = featured[index];
    if (!system) throw new Error('Missing default comparison profile');
    return `<section class="compare-column" data-compare aria-label="${t.columnLabels[index]}">
        <label hidden><span class="sr-only">${t.columnLabels[index]}</span>
            <select>${featured.map((item) => `<option value="${item.id}"${item.id === system.id ? ' selected' : ''}>${item.name}</option>`).join('')}</select>
        </label>
        <h4 data-comparison-name>${system.name}</h4>
        <dl>${system[language].map((value, field) => `<div><dt>${t.fields[field] ?? ''}</dt><dd data-comparison-field>${value}</dd></div>`).join('')}</dl>
        <a class="text-link" data-profile-link href="#${system.id}">${t.profileLink} <span aria-hidden="true">↓</span></a>
    </section>`;
}

function harnesses(t: Copy, language: Language) {
    return `<section class="wrap section" id="harnesses" aria-labelledby="harnesses-title">
        <div class="section-head"><h2 id="harnesses-title">${t.compareTitle}</h2><p>${t.compareIntro}</p></div>
        <div class="comparison">
            <h3>${t.comparison}</h3>
            <div class="compare-grid">${comparisonColumn(t, language, 0)}${comparisonColumn(t, language, 1)}</div>
        </div>
        <h3 class="groups-title">${t.priorityTitle}</h3>
        <div class="profile-grid">${featured.map((system) => profile(t, language, system)).join('')}</div>
        <h3 class="groups-title">${t.others}</h3>
        <div class="other-grid">${systems
            .slice(priorities)
            .map(
                (system) =>
                    `<article class="other-profile" id="${system.id}"><h4>${system.name}</h4><p>${system[language][1]}</p>${sourceReference(system)}</article>`,
            )
            .join('')}</div>
    </section>`;
}

function sources(t: Copy) {
    return `<section class="wrap section sources" id="source" aria-labelledby="source-title">
        <div><h2 id="source-title">${t.source}</h2>
            <p><cite>${paperTitle}: A Source-Code Study of Eleven Systems</cite></p>
            <p>${authors} · <a href="${paper}">arXiv:2609.00006v1</a></p>
        </div>
        <div><p>${t.scope}</p><p>${t.findings}</p><p>${t.platforms}</p><p>${t.meta}</p></div>
    </section>`;
}

function languageLinks(origin: string, language: Language) {
    return `<link rel="canonical" href="${origin}/${language}/" />
            <link rel="alternate" hreflang="fr" href="${origin}/fr/" />
            <link rel="alternate" hreflang="en" href="${origin}/en/" />`;
}

export function renderSite(html: string, language: Language, origin: string | undefined) {
    const t = content[language];
    return html
        .replace(
            '<title>Harness Engineering</title>',
            `<title>${t.title.join(' ').slice(0, -1)} · Harness Engineering</title>
            <meta name="description" content="${t.description}" />${origin ? '\n            ' + languageLinks(origin, language) : ''}`,
        )
        .replace(
            '<main id="content"></main>',
            `${header(t, language)}
            <main id="content">
                ${hero(t)}${loop(t)}${anatomy(t)}${harnesses(t, language)}${sources(t)}
            </main>
            <footer class="wrap site-footer"><p>${t.adaptation}</p><a href="#source">${t.quickSource}</a></footer>`,
        );
}
