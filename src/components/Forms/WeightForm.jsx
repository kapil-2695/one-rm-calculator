import React from "react"

export default function WeightsForm({ oneRM }) {
    const [weight, setWeight] = React.useState(() => NaN)
    const [reps, setReps] = React.useState(() => 5)

    function handleChange(event) {
        setWeight(NaN)
        setReps(event.target.value)
    }

    function handleSubmit(event) {
        event.preventDefault()
        setWeight(oneRM.calculateWeight(Number(reps)))
    }

    React.useEffect(() => {
        setWeight(NaN)
        setReps(5)
    }, [oneRM])


    return (
        <div className={`weight-calculator-form form ${!oneRM ? "disable-form" : ""}`}>

            <h2>
                <span>2.</span> Calculate Weight to be lifted for given Reps:
            </h2>

            <form onSubmit={handleSubmit} method="post">
                <label htmlFor="reps-input2">
                    Reps to be done:
                </label>
                <input
                    name="reps" id="reps-input2" type="number" placeholder="5"
                    min={1} step={1} max={30} required
                    value={reps} onChange={handleChange}
                />
                <button>Calculate weight</button>
            </form>

            {!isNaN(weight) && oneRM
                ? <p className="result">
                    You can lift
                    <span className="highlight">
                        {weight} {oneRM.unit}
                    </span>
                    for {reps} repetitions
                </p>
                : <p></p>
            }

        </div>
    )
}