// Basic implementation of Laplace Mechanism for Differential Privacy visualization

export function addNoise(value, epsilon) {
    // Simple Laplace noise generator
    const sensitivity = 1; // Assuming sensitivity of 1 for this demo
    const scale = sensitivity / epsilon;
    const u = 0.5 - Math.random();
    const noise = -Math.sign(u) * scale * Math.log(1 - 2 * Math.abs(u));
    return value + noise;
}

export function runSimulation(scenario, privacyBudget) {
    // Mock simulation logic
    const baseEfficiency = 90;
    const baseDeliveryTime = 24; // Hours

    let impact = 0;
    if (scenario === 'supply_disruption') impact = -15;
    if (scenario === 'demand_spike') impact = -5;
    if (scenario === 'transport_strike') impact = -20;

    // Raw Results
    const rawEfficiency = Math.max(0, Math.min(100, baseEfficiency + impact));
    const rawDeliveryTime = baseDeliveryTime + (Math.abs(impact) * 0.5);

    // Private Results (Noised)
    // Higher epsilon = Less noise (Less privacy)
    // Lower epsilon = More noise (More privacy)
    const epsilon = parseFloat(privacyBudget);

    const privateEfficiency = Math.max(0, Math.min(100, addNoise(rawEfficiency, epsilon)));
    // Delivery time usually shouldn't be negative, clamping
    const privateDeliveryTime = Math.max(1, addNoise(rawDeliveryTime, epsilon));

    return {
        raw: {
            efficiency: rawEfficiency,
            deliveryTime: rawDeliveryTime
        },
        privateData: {
            efficiency: privateEfficiency,
            deliveryTime: privateDeliveryTime
        }
    };
}
