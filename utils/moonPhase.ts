export const getMoonPhase = (date: Date = new Date()) => {
    // Known New Moon: January 6, 2000 (Epoch)
    const knownNewMoon = new Date('2000-01-06T18:14:00Z');
    const lunation = 29.53058867; // Average length of synodic month

    const diffTime = date.getTime() - knownNewMoon.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    // Normalize to 0-1 cycle
    const totalCycles = diffDays / lunation;
    const currentCycle = totalCycles - Math.floor(totalCycles);

    // Map to 8 phases
    // 0.0 - 0.02: New Moon
    // 0.02 - 0.24: Waxing Crescent
    // 0.24 - 0.26: First Quarter
    // 0.26 - 0.49: Waxing Gibbous
    // 0.49 - 0.51: Full Moon
    // 0.51 - 0.74: Waning Gibbous
    // 0.74 - 0.76: Last Quarter
    // 0.76 - 0.98: Waning Crescent
    // 0.98 - 1.0: New Moon

    // Simplified mapping indices (0-7)
    // We can multiply by 8 and round? 
    // Let's use ranges for better labeling.

    let phase = '';
    let icon = '';
    let ritual = '';
    let description = '';

    if (currentCycle < 0.03 || currentCycle >= 0.97) {
        phase = 'New Moon';
        icon = '🌑';
        ritual = 'Set Intentions';
        description = 'Plant seeds for the future. Write down your top 3 desires.';
    } else if (currentCycle < 0.22) {
        phase = 'Waxing Crescent';
        icon = '🌒';
        ritual = 'Visualize';
        description = 'Refine your plan. Visualize the outcome with emotion.';
    } else if (currentCycle < 0.28) {
        phase = 'First Quarter';
        icon = '🌓';
        ritual = 'Take Action';
        description = 'Obstacles may appear. Push through with inspired action.';
    } else if (currentCycle < 0.47) {
        phase = 'Waxing Gibbous';
        icon = '🌔';
        ritual = 'Trust';
        description = 'Refine and perfect. Trust that the universe is working.';
    } else if (currentCycle < 0.53) {
        phase = 'Full Moon';
        icon = '🌕';
        ritual = 'Release';
        description = 'Gratitude & Release. Let go of what no longer serves you.';
    } else if (currentCycle < 0.72) {
        phase = 'Waning Gibbous';
        icon = '🌖';
        ritual = 'Receive';
        description = 'Relax and accept. Share your abundance with others.';
    } else if (currentCycle < 0.78) {
        phase = 'Last Quarter';
        icon = '🌗';
        ritual = 'Evaluate';
        description = 'Reflect on the month. What worked? What didn\'t?';
    } else {
        phase = 'Waning Crescent';
        icon = '🌘';
        ritual = 'Rest';
        description = 'Rest and restore. Prepare for the new cycle.';
    }

    return { phase, icon, ritual, description };
};
