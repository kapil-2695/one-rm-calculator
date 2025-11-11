import React from "react"
import { calculateOneRM } from "../../utils/functions"


function setDefaultLiftData() {
    return { weight: 30.0, reps: 5, method: "epley", unit: "kg" }
}


export default function InputForm({ oneRM, setOneRM }) {
    const [liftData, setLiftData] = React.useState(setDefaultLiftData) //lazy loading state

    function handleChange(event) {
        const { name, value } = event.target
        setLiftData(prevData => {
            return { ...prevData, [name]: value }
        })
    }

    function handleSubmit(event) {
        event.preventDefault()
        setOneRM(calculateOneRM(liftData))  // set oneRM obejct
    }

    function resetForm() {
        setLiftData(setDefaultLiftData) // default reset data
        setOneRM(null)                    // null oneRM obejct
    }


    return (
        <div className="input-form form">
            <form onSubmit={handleSubmit} method="post">
                <label>Unit: </label>
                <fieldset className="unit-fieldset">
                    <label>
                        <input
                            name="unit" type="radio" value="kg" required
                            checked={liftData.unit === "kg"}
                            onChange={handleChange}
                        />
                        kg
                    </label>

                    <label>
                        <input
                            name="unit" type="radio" value="lb" required
                            checked={liftData.unit === "lb"}
                            onChange={handleChange}
                        />
                        lb
                    </label>
                </fieldset>

                <label htmlFor="weight-input">Weight Lifted: </label>
                <input
                    name="weight" id="weight-input" type="number" placeholder="30.0"
                    min={0} step={0.000001} required
                    value={liftData.weight}
                    onChange={handleChange}
                />

                <label htmlFor="reps-input">No. of Repetitions: </label>
                <input
                    name="reps" id="reps-input" type="number" placeholder="5"
                    min={1} step={1} max={10} required
                    value={liftData.reps}
                    onChange={handleChange}
                />

                <label className="method-label">Method: </label>
                <fieldset className="method-fieldset">
                    <label>
                        <input
                            name="method" type="radio" value="epley" required
                            checked={liftData.method === "epley"}
                            onChange={handleChange}
                        />
                        Epley Method
                    </label>
                    <label>
                        <input
                            name="method" type="radio" value="brzycki" required
                            checked={liftData.method === "brzycki"}
                            onChange={handleChange}
                        />
                        Brzycki Method
                    </label>
                    <label>
                        <input
                            name="method" type="radio" value="lombardi" required
                            checked={liftData.method === "lombardi"}
                            onChange={handleChange}
                        />
                        Lombardi Method
                    </label>
                </fieldset>

                <button>Calculate 1RM</button>
            </form>

            <a onClick={resetForm} className="reset-input">Reset</a>

            {oneRM
                ? <p className="result">
                    Your 1RM is:
                    <span className="highlight">
                        {oneRM.oneRM} {oneRM.unit}
                    </span>
                </p>
                : <p></p>
            }
        </div>
    )
}