// Task 2: Beam object (length in m, width in m, depth in m, udl in kN/m)
const beam = {
    length: 6,
    width: 0.23,
    depth: 0.45,
    udl: 20
};

// Task 3: Cross-sectional area -> A = b * d
function calculateArea(width, depth) {
    return width * depth;
}

// Task 4: Total uniformly distributed load -> W = w * L
function calculateTotalLoad(w, length) {
    return w * length;
}

// Task 5: Support reactions for simply supported beam with full UDL -> RA = RB = (w * L) / 2
function calculateReactions(w, length) {
    const reaction = (w * length) / 2;
    return {
        RA: reaction,
        RB: reaction
    };
}

// Task 6: Maximum bending moment -> M_max = (w * L^2) / 8
function calculateMaxMoment(w, length) {
    return (w * Math.pow(length, 2)) / 8;
}

// Task 7: Sum of point loads using a for loop
const loads = [10, 20, 15, 25, 30];

function sumPointLoads(loadArray) {
    let total = 0;
    for (let i = 0; i < loadArray.length; i++) {
        total += loadArray[i];
    }
    return total;
}

// Challenge: Combine all calculations for a beam object
function analyzeBeam(beamObj) {
    const area = calculateArea(beamObj.width, beamObj.depth);
    const totalLoad = calculateTotalLoad(beamObj.udl, beamObj.length);
    const reactions = calculateReactions(beamObj.udl, beamObj.length);
    const maxMoment = calculateMaxMoment(beamObj.udl, beamObj.length);

    return {
        area: Number(area.toFixed(4)),
        totalLoad,
        RA: reactions.RA,
        RB: reactions.RB,
        maxMoment
    };
}

// --- Verification for default beam (Task 2–7 & Challenge) ---
console.log(`Cross-sectional area: ${Number(calculateArea(beam.width, beam.depth).toFixed(4))} m²`);
console.log(`Total load: ${calculateTotalLoad(beam.udl, beam.length)} kN`);
console.log("Reactions:", calculateReactions(beam.udl, beam.length));
console.log(`Maximum bending moment: ${calculateMaxMoment(beam.udl, beam.length)} kN·m`);
console.log(`Total point load: ${sumPointLoads(loads)} kN`);
console.log("Beam analysis:", analyzeBeam(beam));

// --- Test cases (Section 4) ---
const testCases = [
    { udl: 20, length: 6 },
    { udl: 10, length: 4 },
    { udl: 30, length: 8 },
    { udl: 15, length: 10 }
];

console.table(
    testCases.map(({ udl, length }) => {
        const totalLoad = calculateTotalLoad(udl, length);
        const { RA, RB } = calculateReactions(udl, length);
        const maxMoment = calculateMaxMoment(udl, length);
        return { udl, length, totalLoad, RA, RB, maxMoment };
    })
);