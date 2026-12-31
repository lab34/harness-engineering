import type { Language } from './site-content.ts';

export type Phase = 'request' | 'proposal' | 'execute' | 'retry' | 'finish';
export type Step = readonly [title: string, detail: string, event: string, phase: Phase];

interface Observation {
    harness: string;
    decision: string;
    experience: string;
}

interface Scenario {
    title: string;
    question: string;
    task: string;
    steps: readonly Step[];
    examples: readonly Observation[];
    page: number;
    section: string;
}

export interface ScenarioCopy {
    nav: string;
    title: string;
    intro: string;
    evidence: string;
    decision: string;
    experience: string;
    scenarios: Record<'permissions' | 'context' | 'editing', Scenario>;
}

export const scenarioContent = {
    fr: {
        nav: 'Cas limites',
        title: 'Quand la boucle doit trancher',
        intro: 'Une action risquée, une conversation trop longue, une édition ambiguë. Suivez chaque simulation, puis voyez comment les choix du harness changent ce que vous voyez et ce que vous devez faire.',
        evidence:
            'Comparaison d’après les versions étudiées en 2026. La configuration et le mode choisis peuvent changer le résultat.',
        decision: 'Ce que décide le harness',
        experience: 'Ce que vous remarquez',
        scenarios: {
            permissions: {
                title: 'Écrire hors du projet',
                question:
                    'Une action peut être approuvée et rester bloquée par l’environnement d’exécution.',
                task: 'Le test doit enregistrer un rapport hors du dépôt.',
                steps: [
                    [
                        'Repérer l’action',
                        'Le test doit écrire son rapport dans un dossier situé hors de l’espace du projet. Le modèle propose de lancer le test.',
                        'Écriture externe proposée.',
                        'request',
                    ],
                    [
                        'Appliquer la règle',
                        'La politique de cette simulation demande une confirmation pour cette destination. Le développeur approuve l’action.',
                        'Action approuvée pour cette tentative.',
                        'proposal',
                    ],
                    [
                        'Vérifier l’isolation',
                        'Le processus reste dans un bac à sable dont les droits d’écriture ne couvrent pas ce dossier. Le harness renvoie le refus au modèle, qui peut proposer un emplacement autorisé.',
                        'Écriture bloquée par le bac à sable.',
                        'execute',
                    ],
                ],
                examples: [
                    {
                        harness: 'Claude Code',
                        decision:
                            'Des règles et un classificateur de risque peuvent précéder le dialogue de confirmation. L’isolation est une option séparée.',
                        experience:
                            'Selon les réglages, un dialogue vous rend la main sur l’action avant son lancement.',
                    },
                    {
                        harness: 'Codex',
                        decision:
                            'La politique d’approbation et le bac à sable du système d’exploitation encadrent des décisions différentes.',
                        experience:
                            'Une écriture hors de la zone autorisée peut exiger une nouvelle décision, même si le premier lancement était approuvé.',
                    },
                    {
                        harness: 'Gemini CLI',
                        decision:
                            'Le mode d’approbation choisit quand solliciter l’utilisateur. Le bac à sable impose des contraintes distinctes sur les chemins et le réseau.',
                        experience:
                            'Un mode peut fluidifier les éditions tout en vous sollicitant pour une commande.',
                    },
                    {
                        harness: 'Mistral Vibe',
                        decision:
                            'Le profil, les règles par outil ou par chemin et les confirmations encadrent l’action dans la version étudiée.',
                        experience:
                            'Le profil utilisé peut changer le nombre de confirmations et les actions disponibles.',
                    },
                    {
                        harness: 'OpenCode',
                        decision:
                            'L’analyse syntaxique des commandes aide à repérer les chemins extérieurs au projet et à appliquer la règle correspondante.',
                        experience:
                            'Une action dans le dépôt et une action sur un autre dossier peuvent déclencher des demandes différentes.',
                    },
                ],
                page: 35,
                section: '§ 10',
            },
            context: {
                title: 'Continuer après une longue session',
                question:
                    'La compaction résume ou réduit l’historique pour libérer de la place dans le contexte du modèle.',
                task: 'Reprendre le test après une longue session de débogage.',
                steps: [
                    [
                        'Atteindre la limite',
                        'Les anciens messages et résultats de tests occupent presque toute la fenêtre de contexte, la quantité de texte que le modèle peut recevoir à la fois.',
                        'Le contexte approche de sa limite.',
                        'request',
                    ],
                    [
                        'Réduire l’historique',
                        'Le harness remplace une partie des échanges par un résumé et garde les derniers messages. Un détail ancien peut disparaître du contexte actif.',
                        'Historique condensé. Le dernier échec est conservé.',
                        'proposal',
                    ],
                    [
                        'Retrouver un détail',
                        'Le résumé suffit pour reprendre. Pour vérifier une contrainte ancienne, le modèle relit le fichier du dépôt où elle est documentée.',
                        'Contrainte retrouvée dans le dépôt.',
                        'execute',
                    ],
                ],
                examples: [
                    {
                        harness: 'Claude Code',
                        decision:
                            'Dans l’instantané étudié, il crée un résumé à un seuil de contexte et réintroduit certains fichiers après la compaction.',
                        experience:
                            'La tâche peut continuer dans la même session, avec une sélection de ce qui reste visible au modèle.',
                    },
                    {
                        harness: 'Codex',
                        decision:
                            'L’article décrit une compaction locale ou distante et une mémoire entre sessions entretenue par un mécanisme distinct.',
                        experience:
                            'Reprendre le fil dans la même session et retrouver une note dans une nouvelle session correspondent à deux mécanismes.',
                    },
                    {
                        harness: 'Gemini CLI',
                        decision:
                            'Le harness peut condenser l’historique par étapes et préserver textuellement sa partie récente.',
                        experience:
                            'Les derniers échanges peuvent garder leurs détails alors que les plus anciens sont représentés par un résumé.',
                    },
                ],
                page: 32,
                section: '§§ 9.5–9.6',
            },
            editing: {
                title: 'Modifier un bloc qui apparaît deux fois',
                question:
                    'La stratégie d’édition détermine comment le harness localise un changement et réagit en cas de doute.',
                task: 'Corriger une assertion présente dans deux tests proches.',
                steps: [
                    [
                        'Proposer le changement',
                        'Le modèle fournit le texte à remplacer et le nouveau texte. Deux blocs du fichier contiennent la même assertion.',
                        'Deux correspondances pour la même édition.',
                        'request',
                    ],
                    [
                        'Refuser une cible ambiguë',
                        'Dans cette simulation, l’outil d’édition exige une correspondance unique. Il signale l’ambiguïté au modèle.',
                        'Modification refusée. Le fichier est intact.',
                        'proposal',
                    ],
                    [
                        'Préciser et relancer',
                        'Le modèle ajoute le nom du test et les lignes voisines pour désigner le bon bloc. Le harness applique la modification et relance le test.',
                        'Cible unique. Édition appliquée.',
                        'execute',
                    ],
                ],
                examples: [
                    {
                        harness: 'Claude Code',
                        decision:
                            'Le remplacement exact exige que l’ancien texte soit unique dans le fichier.',
                        experience:
                            'Une édition imprécise revient en erreur et le modèle doit proposer une cible plus précise.',
                    },
                    {
                        harness: 'Codex',
                        decision:
                            'Le patch décrit des blocs de modification avec des lignes de contexte pour les localiser.',
                        experience:
                            'Les lignes environnantes peuvent distinguer deux assertions identiques si elles identifient le bon bloc.',
                    },
                    {
                        harness: 'Gemini CLI',
                        decision:
                            'L’outil peut essayer plusieurs méthodes de correspondance et demander au modèle de réparer une édition en échec.',
                        experience:
                            'Une reprise de la proposition peut avoir lieu pendant le même tour.',
                    },
                    {
                        harness: 'Mistral Vibe',
                        decision:
                            'L’édition exacte de la version étudiée signale une cible ambiguë lorsque le remplacement demande une occurrence unique.',
                        experience:
                            'Le modèle doit expliciter la cible avant que le fichier soit modifié.',
                    },
                ],
                page: 28,
                section: '§ 8.4',
            },
        },
    },
    en: {
        nav: 'Edge cases',
        title: 'When the loop has to decide',
        intro: 'A risky action, an overlong conversation, an ambiguous edit. Follow each simulation, then see how the harness changes what you notice and what you have to do.',
        evidence:
            'Comparison based on the versions studied in 2026. Configuration and selected modes can change the outcome.',
        decision: 'What the harness decides',
        experience: 'What you notice',
        scenarios: {
            permissions: {
                title: 'Writing outside the project',
                question: 'An approved action can still be blocked by its execution environment.',
                task: 'The test needs to write a report outside the repository.',
                steps: [
                    [
                        'Identify the action',
                        'The test needs to write its report outside the project workspace. The model proposes running the test.',
                        'External write proposed.',
                        'request',
                    ],
                    [
                        'Apply the policy',
                        'The policy in this simulation asks for confirmation for this destination. The developer approves the action.',
                        'Action approved for this attempt.',
                        'proposal',
                    ],
                    [
                        'Check isolation',
                        'The process stays in a sandbox whose write permissions do not cover that folder. The harness returns the denial to the model, which can suggest an allowed location.',
                        'Write blocked by the sandbox.',
                        'execute',
                    ],
                ],
                examples: [
                    {
                        harness: 'Claude Code',
                        decision:
                            'Rules and a risk classifier can precede the confirmation dialog. Isolation is a separate option.',
                        experience:
                            'Depending on the settings, a dialog gives you control over the action before it starts.',
                    },
                    {
                        harness: 'Codex',
                        decision:
                            'The approval policy and operating system sandbox govern separate decisions.',
                        experience:
                            'Writing outside the allowed area can require a new decision even after the initial launch was approved.',
                    },
                    {
                        harness: 'Gemini CLI',
                        decision:
                            'The approval mode controls when the user is asked. The sandbox applies separate limits to paths and network access.',
                        experience:
                            'A mode can streamline edits while still asking before a command runs.',
                    },
                    {
                        harness: 'Mistral Vibe',
                        decision:
                            'In the studied version, the profile, tool or path rules, and confirmations govern the action.',
                        experience:
                            'Switching profiles can change which actions are available and how often you see a prompt.',
                    },
                    {
                        harness: 'OpenCode',
                        decision:
                            'Parsing a command helps identify paths outside the project and apply the corresponding rule.',
                        experience:
                            'An action in the repository and one in another folder can trigger different prompts.',
                    },
                ],
                page: 35,
                section: '§ 10',
            },
            context: {
                title: 'Continuing after a long session',
                question:
                    'Compaction summarizes or trims history to free up space in the model’s context.',
                task: 'Return to the test after a long debugging session.',
                steps: [
                    [
                        'Approach the limit',
                        'Old messages and test results fill nearly all of the context window, the amount of text the model can receive at once.',
                        'Context is nearing its limit.',
                        'request',
                    ],
                    [
                        'Reduce the history',
                        'The harness replaces some exchanges with a summary and keeps the recent messages. An earlier detail can drop out of the active context.',
                        'History condensed. The latest failure is kept.',
                        'proposal',
                    ],
                    [
                        'Recover a detail',
                        'The summary is enough to resume. To check an earlier constraint, the model rereads the repository file where it was documented.',
                        'Constraint recovered from the repository.',
                        'execute',
                    ],
                ],
                examples: [
                    {
                        harness: 'Claude Code',
                        decision:
                            'In the studied snapshot, it summarizes at a context threshold and restores selected files after compaction.',
                        experience:
                            'The same session can continue with a selection of what stays visible to the model.',
                    },
                    {
                        harness: 'Codex',
                        decision:
                            'The paper describes local or remote compaction and a separate cross-session memory system.',
                        experience:
                            'Picking up the current thread and recalling a note in a new session use different mechanisms.',
                    },
                    {
                        harness: 'Gemini CLI',
                        decision:
                            'The harness can condense history in stages and preserve the recent portion verbatim.',
                        experience:
                            'Recent exchanges can keep their detail while older ones are represented by a summary.',
                    },
                ],
                page: 32,
                section: '§§ 9.5–9.6',
            },
            editing: {
                title: 'Editing a block that appears twice',
                question:
                    'The editing strategy determines how the harness locates a change and responds to ambiguity.',
                task: 'Fix an assertion that appears in two nearby tests.',
                steps: [
                    [
                        'Propose the change',
                        'The model provides the old text and its replacement. Two blocks in the file contain the same assertion.',
                        'Two matches for one edit.',
                        'request',
                    ],
                    [
                        'Reject the ambiguous target',
                        'In this simulation, the edit tool requires a unique match. It reports the ambiguity to the model.',
                        'Edit rejected. The file is intact.',
                        'proposal',
                    ],
                    [
                        'Narrow the target and retry',
                        'The model adds the test name and nearby lines to identify the right block. The harness applies the change and reruns the test.',
                        'Unique target. Edit applied.',
                        'execute',
                    ],
                ],
                examples: [
                    {
                        harness: 'Claude Code',
                        decision:
                            'Exact replacement requires the original text to be unique in the file.',
                        experience:
                            'An imprecise edit returns an error, and the model has to propose a more precise target.',
                    },
                    {
                        harness: 'Codex',
                        decision:
                            'A patch describes blocks of changes with surrounding lines to locate them.',
                        experience:
                            'Surrounding lines can distinguish two identical assertions when they identify the right block.',
                    },
                    {
                        harness: 'Gemini CLI',
                        decision:
                            'The tool can try multiple matching methods and ask the model to repair a failed edit.',
                        experience: 'A proposed edit can be revised during the same turn.',
                    },
                    {
                        harness: 'Mistral Vibe',
                        decision:
                            'The exact editor in the studied version reports an ambiguous target when replacement requires one occurrence.',
                        experience: 'The model has to identify the target before the file changes.',
                    },
                ],
                page: 28,
                section: '§ 8.4',
            },
        },
    },
} as const satisfies Record<Language, ScenarioCopy>;
