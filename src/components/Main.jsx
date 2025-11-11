import React from "react"
import InputForm from "./Forms/InputForm"
import RepsForm from "./Forms/RepsForm"
import WeightsForm from "./Forms/WeightForm"

export default function Main() {
    const [oneRM, setOneRM] = React.useState(null)

    return (
        <main>
            <InputForm oneRM={oneRM} setOneRM={setOneRM} />
            <RepsForm oneRM={oneRM} />
            <WeightsForm oneRM={oneRM} />
        </main>
    )
}