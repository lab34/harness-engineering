const names = [
    'Claude Code',
    'Codex',
    'Gemini CLI',
    'Mistral Vibe',
    'OpenCode',
    'OpenHands',
    'Aider',
    'Mini-SWE-Agent',
    'Hermes',
    'Pi',
    'OpenClaw',
] as const;

export const ids = [
    'claude-code',
    'codex',
    'gemini-cli',
    'mistral-vibe',
    'opencode',
    'openhands',
    'aider',
    'mini-swe-agent',
    'hermes',
    'pi',
    'openclaw',
] as const;

export const paper = 'https://arxiv.org/abs/2609.00006v1';
export const paperPdf = 'https://arxiv.org/pdf/2609.00006v1';
export const authors = 'Paul Barbaste, Tristan Darrigol, Germain Vu, Tom Wiltberger';
export const paperTitle =
    'Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents';
export const priorities = 5;

type Profile = readonly [signature: string, operation: string, tradeoff: string];

export const profiles = {
    fr: [
        [
            'Outils à la demande',
            'Le harness présente certains outils au modèle quand ils deviennent utiles. Des sous-agents peuvent démarrer avec une copie du contexte parent.',
            'Moins de définitions d’outils au départ. Le mécanisme de découverte doit rester fiable.',
        ],
        [
            'Mémoire entre sessions',
            'Le harness maintient des notes que des sessions ultérieures peuvent réutiliser. Un bac à sable au niveau du système d’exploitation encadre l’exécution des commandes.',
            'La continuité et l’isolation ajoutent des mécanismes à configurer et à vérifier.',
        ],
        [
            'Routage des modèles',
            'Le choix du modèle fait partie de l’exécution. Le harness peut sélectionner un modèle selon le travail à réaliser. Il expose aussi un serveur Agent-to-Agent pour l’orchestration distante.',
            'Adapter le modèle au travail demande une politique de routage et des solutions de repli.',
        ],
        [
            'Règles composables',
            'Des middleware, ou couches intermédiaires, appliquent autour de chaque tour des règles comme les limites de coût ou de tours. L’Agent Client Protocol (ACP), qui relie un client à un agent, permet aussi de revenir à un état antérieur.',
            'Chaque règle peut évoluer séparément. Leur ordre détermine comment elles interagissent.',
        ],
        [
            'Architecture client-serveur',
            'Le serveur porte les sessions et l’exécution. Plusieurs clients, dont le terminal, pilotent ce même moteur. Les permissions tiennent compte de la syntaxe des commandes.',
            'Les interfaces partagent le moteur. Il faut définir et maintenir leur contrat avec le serveur.',
        ],
        [
            'Journal persistant',
            'La conversation s’appuie sur un journal d’événements. Des lots d’outils peuvent s’exécuter en parallèle avec des verrous sur les ressources partagées. OpenHands peut aussi héberger un autre harness via ACP.',
            '',
        ],
        [
            'Formats d’édition multiples',
            'Aider adapte la représentation des modifications au modèle. Il peut lui renvoyer les erreurs d’analyse ou de test pour corriger une édition.',
            '',
        ],
        [
            'Boucle linéaire',
            'Un outil de commande, un historique et des limites suffisent à illustrer la mécanique de base d’un agent de code.',
            '',
        ],
        [
            'Procédures entretenues par l’agent',
            'Hermes peut enregistrer des procédures réutilisables et vérifier le travail au moment où la boucle propose de s’arrêter.',
            '',
        ],
        [
            'Noyau extensible',
            'Un petit noyau laisse aux extensions une grande partie des fonctions. Les sessions peuvent bifurquer pour explorer un autre chemin.',
            '',
        ],
        [
            'Passerelle multicanal',
            'Cet assistant généraliste reçoit des demandes depuis plusieurs messageries et délègue le codage à des agents spécialisés.',
            '',
        ],
    ],
    en: [
        [
            'Tools loaded on demand',
            'The harness reveals some tools to the model as they become useful. Subagents can start with a copy of the parent context.',
            'Fewer tool definitions up front. Discovery must stay reliable.',
        ],
        [
            'Cross-session memory',
            'The harness maintains notes that later sessions can reuse. An operating-system sandbox constrains command execution.',
            'Continuity and isolation add mechanisms to configure and verify.',
        ],
        [
            'Model routing',
            'Model selection is part of execution. The harness can choose a model for the work at hand. It also exposes an Agent-to-Agent server for remote orchestration.',
            'Matching a model to the job requires a routing policy and fallbacks.',
        ],
        [
            'Composable rules',
            'Middleware applies rules such as cost or turn limits around each turn. The Agent Client Protocol (ACP), which connects a client to an agent, also exposes a way to rewind to an earlier state.',
            'Rules can evolve separately. Their order determines how they interact.',
        ],
        [
            'Client–server architecture',
            'The server owns sessions and execution. Multiple clients, including the terminal, control the same engine. Permissions take command syntax into account.',
            'Interfaces share the engine. Their contract with the server needs to be defined and maintained.',
        ],
        [
            'Persistent event log',
            'A conversation is backed by an event log. Batches of tools can run in parallel with locks on shared resources. OpenHands can also host another harness through ACP.',
            '',
        ],
        [
            'Multiple edit formats',
            'Aider adapts how edits are represented for the model. It can feed lint or test failures back to the model for another edit.',
            '',
        ],
        [
            'Linear loop',
            'A command tool, a history, and a set of limits illustrate the basic mechanics of a coding agent.',
            '',
        ],
        [
            'Agent-maintained skills',
            'Hermes can save reusable procedures and verify the work when the loop proposes to stop.',
            '',
        ],
        [
            'Extensible core',
            'A small core leaves much of the behavior to extensions. Sessions can branch to explore another path.',
            '',
        ],
        [
            'Multichannel gateway',
            'This general-purpose assistant takes requests from multiple messaging apps and delegates coding to specialized agents.',
            '',
        ],
    ],
} satisfies Record<Language, readonly Profile[]>;

export const references = [
    [27, '§ 8.3'],
    [34, '§ 9'],
    [26, '§ 7'],
    [14, '§ 6.2'],
    [39, '§ 10.9'],
    [13, '§ 6.2'],
    [16, '§ 6.3'],
    [5, '§ 2.4'],
    [15, '§ 6.2'],
    [12, '§ 5'],
    [10, '§ 4.1'],
] as const;

export const systems = names.map((name, index) => {
    const id = ids[index];
    const reference = references[index];
    const fr = profiles.fr[index];
    const en = profiles.en[index];
    if (!id || !reference || !fr || !en) throw new Error(`Incomplete profile for ${name}`);
    return { name, id, reference, fr, en };
});

export type Language = 'fr' | 'en';

export const content = {
    fr: {
        skip: 'Aller au contenu',
        nav: ['La boucle', 'Les 7 briques', 'Les harness'],
        theme: 'Thème',
        themes: ['Système', 'Clair', 'Sombre'],
        title: ['Anatomie d’un', 'agent de code.'],
        description:
            'Un modèle propose. Le harness agit. Suivez une correction de test pour comprendre comment la couche d’exécution relie le modèle aux outils, puis comparez les choix des agents que vous utilisez.',
        citationPrefix: 'D’après l’étude de',
        citeLink: 'Lire la prépublication',
        loopTitle: 'Dans la boucle agentique',
        loopIntro: 'Une tâche, un test, plusieurs allers-retours entre le modèle et le dépôt.',
        example: 'Corrige le test qui échoue.',
        restart: 'Recommencer',
        next: 'Étape suivante',
        previous: 'Étape précédente',
        diagram: ['Développeur', 'Harness', 'Modèle', 'Dépôt', 'Contexte · Permissions · Outils'],
        steps: [
            [
                'Préparer le contexte',
                'Le harness réunit la demande et les consignes du dépôt avant d’interroger le modèle.',
                'Contexte préparé avec AGENTS.md.',
            ],
            [
                'Demander une action',
                'Le modèle demande de lire le test et le fichier concerné. Le harness reçoit un appel d’outil structuré.',
                'Action proposée · lire le test.',
            ],
            [
                'Vérifier et exécuter',
                'Le harness vérifie les permissions, lit les fichiers puis applique une correction et lance le test à la demande du modèle.',
                'Action autorisée · test lancé.',
            ],
            [
                'Observer et retenter',
                'Le test échoue encore. Le harness renvoie l’erreur au modèle, qui corrige sa première modification.',
                'Échec · nouvelle tentative.',
            ],
            [
                'Vérifier et terminer',
                'Le test passe. Le modèle résume la modification et le harness termine le tour.',
                'Test réussi · tour terminé.',
            ],
        ],
        anatomyTitle: 'Les sept briques du harness',
        anatomyIntro:
            'Sept fonctions à distinguer, même quand un projet en laisse certaines à des extensions.',
        anatomy: [
            [
                'Boucle agentique',
                'Alterner les appels au modèle et les actions, puis décider quand réessayer ou s’arrêter.',
            ],
            [
                'Intégration du modèle',
                'Préparer les requêtes, choisir un modèle et adapter les échanges à son fournisseur.',
            ],
            [
                'Outils et actions',
                'Permettre au modèle de lire un fichier, de proposer une édition ou de demander un test.',
            ],
            [
                'Contexte et mémoire',
                'Choisir ce que le modèle voit pendant ce tour et ce que les sessions suivantes pourront retrouver.',
            ],
            [
                'Sécurité et permissions',
                'Autoriser une action, demander une confirmation ou limiter ses effets dans un bac à sable.',
            ],
            ['Orchestration', 'Déléguer des tâches à des sous-agents et combiner leurs résultats.'],
            [
                'Extensibilité',
                'Ajouter des procédures (skills), des actions déclenchées par un événement (hooks) ou des outils externes via le Model Context Protocol (MCP).',
            ],
        ],
        compareTitle: 'Comparer les harness',
        compareIntro:
            'Cinq profils détaillés, comparés sur les mêmes axes. Les détails correspondent aux versions étudiées en 2026.',
        comparison: 'Comparaison côte à côte',
        columnLabels: ['Premier harness', 'Second harness'],
        fields: ['Choix d’architecture', 'Fonctionnement', 'Compromis'],
        profileLink: 'Voir la fiche',
        priorityTitle: 'Les cinq profils principaux',
        others: 'Six autres systèmes',
        source: 'Article et méthode',
        scope: 'L’étude examine le code source de onze systèmes, généralement dans leurs versions de juillet 2026. Pour Claude Code, elle s’appuie sur un instantané de mars 2026. Elle décrit des architectures et ne fournit pas de classement sur un test commun.',
        findings:
            'Dans ce corpus, les auteurs n’ont observé ni framework agentique généraliste dans la boucle d’exécution ni recherche de code par similarité vectorielle. La recherche textuelle et la structure des fichiers jouent un rôle central. Cette observation est datée (section 13.2).',
        platforms:
            'L’article relève aussi un passage de l’outil à la plateforme, avec des extensions distribuées, des interfaces pour d’autres logiciels et des formats repris entre produits (section 14).',
        meta: 'Omnigent est étudié à part comme méta-harness. Il pilote plusieurs harness derrière une interface commune (section 14.4).',
        adaptation:
            'Guide pédagogique d’après la prépublication. Les exemples et schémas sont des illustrations du guide.',
        quickSource: 'Source et méthode',
    },
    en: {
        skip: 'Skip to content',
        nav: ['The loop', 'Seven subsystems', 'Harnesses'],
        theme: 'Theme',
        themes: ['System', 'Light', 'Dark'],
        title: ['Anatomy of a', 'coding agent.'],
        description:
            'A model proposes. The harness acts. Follow a test fix to see how the runtime connects the model to its tools, then compare the choices behind the agents you use.',
        citationPrefix: 'Based on the study by',
        citeLink: 'Read the preprint',
        loopTitle: 'Inside the agent loop',
        loopIntro:
            'One task, one test, and several round trips between the model and the repository.',
        example: 'Fix the failing test.',
        restart: 'Restart',
        next: 'Next step',
        previous: 'Previous step',
        diagram: ['Developer', 'Harness', 'Model', 'Repository', 'Context · Permissions · Tools'],
        steps: [
            [
                'Prepare the context',
                'The harness brings together the request and repository instructions before calling the model.',
                'Context prepared with AGENTS.md.',
            ],
            [
                'Request an action',
                'The model asks to read the test and the relevant file. The harness receives a structured tool call.',
                'Action proposed · read the test.',
            ],
            [
                'Check and execute',
                'The harness checks permissions, reads the files, then applies a fix and runs the test at the model’s request.',
                'Action allowed · test started.',
            ],
            [
                'Observe and retry',
                'The test still fails. The harness feeds the error back to the model, which revises its first edit.',
                'Test failed · retrying.',
            ],
            [
                'Verify and finish',
                'The test passes. The model summarizes the edit and the harness ends the turn.',
                'Test passed · turn ended.',
            ],
        ],
        anatomyTitle: 'Seven harness subsystems',
        anatomyIntro:
            'Seven distinct responsibilities, even when a project leaves some of them to extensions.',
        anatomy: [
            ['Agent loop', 'Alternate model calls with actions and decide when to retry or stop.'],
            [
                'Model integration',
                'Prepare requests, choose a model, and adapt requests to its provider.',
            ],
            [
                'Tools and actions',
                'Let the model read files, propose edits, and request a test run.',
            ],
            [
                'Context and memory',
                'Choose what the model sees this turn and what later sessions can retrieve.',
            ],
            [
                'Safety and permissions',
                'Allow an action, ask for approval, or limit its effects inside a sandbox.',
            ],
            ['Orchestration', 'Delegate work to subagents and combine their results.'],
            [
                'Extensibility',
                'Add reusable procedures (skills), actions triggered by events (hooks), or external tools through the Model Context Protocol (MCP).',
            ],
        ],
        compareTitle: 'Compare the harnesses',
        compareIntro:
            'Five detailed profiles on the same dimensions, based on the versions studied in 2026.',
        comparison: 'Side-by-side comparison',
        columnLabels: ['First harness', 'Second harness'],
        fields: ['Design choice', 'How it works', 'Trade-off'],
        profileLink: 'Read the profile',
        priorityTitle: 'Five highlighted profiles',
        others: 'Six other systems',
        source: 'Paper and methodology',
        scope: 'The study examines the source code of eleven systems, generally at their July 2026 versions. Its Claude Code analysis uses a March 2026 snapshot. It describes architectures and does not rank them on a common test.',
        findings:
            'Across this corpus, the authors observed neither a general-purpose agent framework in the runtime nor vector-similarity search over code. Text search and file structure play a central role. This is a dated finding (section 13.2).',
        platforms:
            'The paper also traces a shift from tools to platforms, with distributed extensions, interfaces for other software, and formats adopted across products (section 14).',
        meta: 'Omnigent is studied separately as a meta-harness. It drives multiple harnesses behind a common interface (section 14.4).',
        adaptation:
            'An educational guide based on the preprint, with original examples and diagrams.',
        quickSource: 'Paper and methodology',
    },
} as const;
