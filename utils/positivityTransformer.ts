export type TransformationResult = {
    original: string;
    transformed: string;
    explanation: string;
    found: boolean;
};

const DICTIONARY: Record<string, { replacement: string; explanation: string }> = {
    scared: {
        replacement: 'learning to feel safe',
        explanation: 'Replaced fear with safety and growth.',
    },
    afraid: { replacement: 'building courage', explanation: 'Shifted focus from fear to courage.' },
    worry: { replacement: 'trust the process', explanation: 'Replaced worry with trust.' },
    worried: { replacement: 'trusting', explanation: 'Replaced worry with trust.' },
    "can't": {
        replacement: 'am learning to',
        explanation: 'Changed limitation to a learning process.',
    },
    cannot: {
        replacement: 'am finding ways to',
        explanation: 'Opened up possibility instead of blocking it.',
    },
    fear: { replacement: 'excitement', explanation: 'Transmuted anxiety into excitement.' },
    hate: { replacement: 'am making peace with', explanation: 'Softened resistance.' },
    "don't have": { replacement: 'am activating', explanation: 'Shifted from lack to creation.' },
    lack: { replacement: 'abundance', explanation: 'Flipped focus to abundance.' },
    impossible: { replacement: 'possible step by step', explanation: ' broke down the blockage.' },
    bad: {
        replacement: 'contrast helping me clarify',
        explanation: 'Viewed the negative as helpful contrast.',
    },
    stress: {
        replacement: 'need for alignment',
        explanation: 'Identified stress as a signal to align.',
    },
    stressed: { replacement: 'aligning', explanation: 'Shifted to active alignment.' },
    tired: { replacement: 'recharging', explanation: 'Framed it as a restorative period.' },
    broke: {
        replacement: 'building wealth',
        explanation: 'Focused on the direction you are going.',
    },
    sick: { replacement: 'healing', explanation: 'Focused on the recovery process.' },
    lonely: {
        replacement: 'connecting with myself',
        explanation: 'Turned isolation into solitude and self-connection.',
    },
    fail: { replacement: 'learn', explanation: 'Reframed failure as learning.' },
    failure: { replacement: 'lesson', explanation: 'Reframed failure as learning.' },
    debt: { replacement: 'past investments', explanation: 'Neutralized the emotion around debt.' },
    anxious: { replacement: 'eager', explanation: 'Shifted energy from anxiety to eagerness.' },
};

export const transformToPositive = (text: string): TransformationResult => {
    let newText = text;
    let explanationParts: string[] = [];

    // Simple case-insensitive replacement
    // In a real app, this would be an LLM or more complex NLP

    let matchFound = false;

    Object.keys(DICTIONARY).forEach((key) => {
        const regex = new RegExp(`\\b${key}\\b`, 'gi');
        if (regex.test(newText)) {
            matchFound = true;
            newText = newText.replace(regex, (match) => {
                // Keep case if capitalized
                const replacement = DICTIONARY[key].replacement;
                return match[0] === match[0].toUpperCase()
                    ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
                    : replacement;
            });
            explanationParts.push(DICTIONARY[key].explanation);
        }
    });

    if (!matchFound) {
        // Fallback for generic text if no specific keywords found but user requested rewrite
        // Just add a generic high-vibe prefix
        return {
            original: text,
            transformed: `I am successfully choosing to feel good about ${text.replace(/^I am |^I /i, '')}`,
            explanation: 'Added empowering language to claim your agency.',
            found: true, // mocked true to show something
        };
    }

    return {
        original: text,
        transformed: newText,
        explanation: [...new Set(explanationParts)].join(' '), // Unique explanations
        found: true,
    };
};
