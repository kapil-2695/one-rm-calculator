import React from "react"

export default function RepsForm({ oneRM }) {
    const [weight, setWeight] = React.useState(() => 10.0) // input
    const [reps, setReps] = React.useState(() => NaN) // to be found

    function handleChange(event) {
        setReps(NaN)
        setWeight(event.target.value)
    }

    function handleSubmit(event) {
        event.preventDefault()
        setReps(oneRM.calculateReps(Number(weight)))
    }

    React.useEffect(() => {
        setReps(NaN)
        setWeight(10.0)
    }, [oneRM])


    return (
        <div className={`reps-calculator-form form ${!oneRM ? "disable-form" : ""}`}>

            <h2>
                <span>1.</span> Calculate Reps for a given Weight:
            </h2>

            <form onSubmit={handleSubmit} method="post">
                <label htmlFor="weight-input2">
                    Weight to be Lifted:
                </label>
                <input
                    name="weight" id="weight-input2" type="number" placeholder="30.0"
                    min={0} step={0.000001} required
                    value={weight} onChange={handleChange}
                />
                <button>Calculate reps</button>
            </form>

            {!isNaN(reps) && oneRM
                ? <p className="result">
                    You can perform
                    <span className="highlight">
                        {reps <= 50 ? reps : "more than 50"} reps
                    </span>
                    with {weight} {oneRM.unit}
                </p>
                : <p></p>
            }

        </div>
    )
}