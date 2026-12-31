function markCurrentBranch(nodes: readonly HTMLAnchorElement[], branch: string | undefined) {
    for (const node of nodes) {
        if (node.dataset['branchNode'] === branch) node.setAttribute('aria-current', 'true');
        else node.removeAttribute('aria-current');
    }

    return (
        nodes
            .find((node) => node.dataset['branchNode'] === branch)
            ?.querySelector('[data-node-title]')?.textContent ?? ''
    );
}

export function mountSession(panel: HTMLElement) {
    const nodes = Array.from(panel.querySelectorAll<HTMLAnchorElement>('[data-branch-node]'));
    const versions = Array.from(panel.querySelectorAll<HTMLElement>('[data-file-state]'));
    const actions = panel.querySelector<HTMLElement>('.session-actions');
    const apply = panel.querySelector<HTMLButtonElement>('[data-apply]');
    const restore = panel.querySelector<HTMLButtonElement>('[data-restore]');
    const status = panel.querySelector<HTMLElement>('[data-session-status]');
    if (!actions || !apply || !restore || !status) return;

    const show = () => {
        const { branch, file } = panel.dataset;
        const activeTitle = markCurrentBranch(nodes, branch);
        let fileTitle = '';
        for (const version of versions) {
            version.hidden = version.dataset['fileState'] !== file;
            if (!version.hidden)
                fileTitle = version.querySelector('[data-version-title]')?.textContent ?? '';
        }
        apply.setAttribute('aria-disabled', String(branch === 'fork'));
        status.textContent = `${panel.dataset['conversationLabel'] ?? ''} · ${activeTitle}. ${panel.dataset['fileLabel'] ?? ''} · ${fileTitle}.`;
    };

    const select = (node: HTMLAnchorElement) => {
        panel.dataset['branch'] = node.dataset['branchNode'];
        show();
    };

    const readHash = () => {
        const node = nodes.find((item) => item.hash === location.hash);
        if (node) select(node);
    };

    for (const node of nodes) {
        node.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            panel.dataset['animate'] = '';
            select(node);
            history.replaceState(null, '', node.hash);
        });
    }

    apply.addEventListener('click', () => {
        const branch = panel.dataset['branch'];
        if (!branch || branch === 'fork') return;
        panel.dataset['file'] = branch;
        show();
    });
    restore.addEventListener('click', () => {
        panel.dataset['file'] = 'fork';
        show();
    });
    window.addEventListener('hashchange', readHash);
    show();
    readHash();
    actions.hidden = false;
    status.hidden = false;
}
