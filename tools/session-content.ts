import type { Language } from './site-content.ts';

export const sessionNodes = [
    { id: 'fork', code: "return raw || 'Untitled';" },
    { id: 'trim', code: "return raw.trim() || 'Untitled';" },
    { id: 'preserve', code: "return raw.trim().length === 0 ? 'Untitled' : raw;" },
] as const;

export const sessionContent = {
    fr: {
        nav: 'Bifurquer',
        title: 'Deux correctifs, un point de départ',
        intro: 'Un test échoue sur un libellé composé uniquement d’espaces. Essayez deux pistes à partir de la même conversation. Au départ, le correctif A est déjà appliqué dans label.ts.',
        conversation: 'Historique de la conversation',
        workspace: 'Fichier sur disque',
        simulation:
            'Dans cette simulation, sélectionner une branche change l’historique actif. Les boutons sous le fichier modifient séparément son contenu.',
        apply: 'Appliquer le correctif actif',
        restore: 'Restaurer le fichier initial',
        active: 'Conversation active',
        file: 'Version du fichier',
        nodes: {
            fork: [
                'Point commun',
                'Le test montre que trois espaces devraient donner le libellé par défaut.',
                'Fichier initial',
            ],
            trim: [
                'A · Tout nettoyer',
                'Supprimer les espaces en bordure de tous les libellés.',
                'Correctif A',
            ],
            preserve: [
                'B · Garder les espaces utiles',
                'Remplacer un libellé vide tout en conservant les espaces des autres libellés.',
                'Correctif B',
            ],
        },
        concepts: [
            [
                'Bifurquer la conversation',
                'Une branche repart des messages communs jusqu’au point choisi et poursuit un autre échange. Les messages propres à l’autre piste restent dans l’historique de cette piste.',
            ],
            [
                'Restaurer un fichier',
                'Un point de restauration, ou checkpoint, garde un état des fichiers auquel l’outil peut revenir. Cela dépend de la fonction de retour arrière du harness.',
            ],
            [
                'Isoler les essais',
                'Un worktree Git est un second répertoire de travail lié au même dépôt. Chaque piste peut y avoir sa propre copie des fichiers, sans écraser les modifications de l’autre répertoire.',
            ],
        ],
        evidenceTitle: 'Dans les versions étudiées',
        evidence: [
            [
                'Codex',
                'Pour déléguer une piste, Codex ouvre un fil de conversation distinct pour le sous-agent. Selon le mode choisi, celui-ci hérite de l’historique complet, des derniers tours, ou démarre avec un contexte neuf. Le choix règle les informations dont le sous-agent dispose au départ.',
                42,
                '§ 11.3',
            ],
            [
                'Pi',
                'Son arbre de session permet de changer de branche de conversation. Le retour dans l’arbre laisse les fichiers tels qu’ils sont sur disque.',
                33,
                '§ 9.5',
            ],
            [
                'Mistral Vibe',
                'Le retour à un point antérieur peut inclure une restauration des fichiers si cette option est choisie.',
                33,
                '§ 9.5',
            ],
            [
                'OpenCode',
                'Des instantanés conservés dans un dépôt Git distinct permettent de revenir sur la conversation et les modifications des fichiers.',
                33,
                '§ 9.5',
            ],
            [
                'Claude Code',
                'L’étude décrit des worktrees Git utilisés pour explorer des pistes concurrentes dans des répertoires séparés.',
                31,
                '§ 8.5',
            ],
        ],
    },
    en: {
        nav: 'Branching',
        title: 'Two fixes, one starting point',
        intro: 'A test fails on a label made up entirely of spaces. Try two approaches from the same conversation. Fix A has already been applied to label.ts at the start.',
        conversation: 'Conversation history',
        workspace: 'File on disk',
        simulation:
            'In this simulation, choosing a branch changes the active history. The buttons below the file change its contents separately.',
        apply: 'Apply the active fix',
        restore: 'Restore the original file',
        active: 'Active conversation',
        file: 'File version',
        nodes: {
            fork: [
                'Shared starting point',
                'The test shows that three spaces should produce the default label.',
                'Original file',
            ],
            trim: [
                'A · Trim every label',
                'Remove leading and trailing spaces from every label.',
                'Fix A',
            ],
            preserve: [
                'B · Preserve useful spaces',
                'Replace a blank label while keeping the spaces in other labels.',
                'Fix B',
            ],
        },
        concepts: [
            [
                'Branch the conversation',
                'A branch shares the messages up to the chosen point and continues with another exchange. Messages specific to the other approach stay in that branch’s history.',
            ],
            [
                'Restore a file',
                'A checkpoint saves a state the tool can restore. This depends on the harness’s rewind feature.',
            ],
            [
                'Isolate the experiments',
                'A Git worktree is a second working directory linked to the same repository. Each approach can have its own copy of the files without overwriting edits in the other directory.',
            ],
        ],
        evidenceTitle: 'In the versions studied',
        evidence: [
            [
                'Codex',
                'To delegate an approach, Codex opens a separate conversation thread for the subagent. Depending on the mode, it inherits the full history, the most recent turns, or starts with fresh context. This controls what information the subagent starts with.',
                42,
                '§ 11.3',
            ],
            [
                'Pi',
                'Its session tree lets you switch conversation branches. Moving through the tree leaves the files on disk as they are.',
                33,
                '§ 9.5',
            ],
            [
                'Mistral Vibe',
                'Rewinding to an earlier point can include restoring files when that option is selected.',
                33,
                '§ 9.5',
            ],
            [
                'OpenCode',
                'Snapshots kept in a separate Git repository allow it to rewind both the conversation and changes to the files.',
                33,
                '§ 9.5',
            ],
            [
                'Claude Code',
                'The study describes Git worktrees used to explore competing approaches in separate directories.',
                31,
                '§ 8.5',
            ],
        ],
    },
} as const satisfies Record<Language, unknown>;
