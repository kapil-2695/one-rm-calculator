const def = { weight: 30.0, reps: 5, method: "epley", unit: "kg" }


export function calculateOneRM({
    weight = def.weight, reps = def.reps,
    method = def.method, unit = def.unit
}) {
    const methodName = method.toLowerCase()

    switch (methodName) {
        case "epley":
            return epleyFormula(weight, reps, unit);
        case "brzycki":
            return brzyckiFormula(weight, reps, unit);
        case "lombardi":
            return lombardiFormula(weight, reps, unit);
        default:
            throw Error("Invalid method provided.");
    }
}


function epleyFormula(weightLifted = def.weight, repsDone = def.reps, unit = def.unit) {
    const oneRM = (weightLifted * (1.0 + repsDone / 30.0)).toFixed(1)

    function calculateReps(weight) {
        return Math.max(0, Math.floor((oneRM / weight - 1) * 30))
    }

    function calculateWeight(reps) {
        return (oneRM / (1 + reps / 30.0)).toFixed(1)
    }

    return { oneRM, calculateReps, calculateWeight, unit }
}


function brzyckiFormula(weightLifted = def.weight, repsDone = def.reps, unit = def.unit) {
    const oneRM = (weightLifted * (36 / (37 - repsDone))).toFixed(1)

    function calculateReps(weight) {
        return Math.max(0, Math.floor(37 - (weight * 36 / oneRM)))
    }

    function calculateWeight(reps) {
        return (oneRM / (36 / (37 - reps))).toFixed(1)
    }

    return { oneRM, calculateReps, calculateWeight, unit }
}


function lombardiFormula(weightLifted = def.weight, repsDone = def.reps, unit = def.unit) {
    const oneRM = (weightLifted * (repsDone ** 0.10)).toFixed(1)

    function calculateReps(weight) {
        return Math.max(0, Math.floor((oneRM / weight) ** 10))
    }

    function calculateWeight(reps) {
        return (oneRM / (reps ** 0.10)).toFixed(1)
    }

    return { oneRM, calculateReps, calculateWeight, unit }
}
