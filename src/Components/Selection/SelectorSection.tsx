import { Button } from "../Button"
import { AirportSelector } from "./AiportSelector"
import { DepartureSelector } from "./DepartureSelector"

export const SelectorSection = () => {
    return (
        <div className="rounded-2xl p-8 md:p-10 border">
            <div className="flex md:flex-row flex-col justify-between space-y-8">
                <AirportSelector />
                <DepartureSelector />
            </div>
            <div className="flex md:mt-0 mt-4 justify-center">
                <Button>Calculate</Button>
            </div>
        </div>
    )
}