import { Trophy } from "../icons/trophy"
import { Prize } from "./prize"



export const Prizes = () => {
    return <div className="flex justify-between gap-2">
        <Prize mainIcon={<Trophy size="md"/>} mainColor="yellow" place="1ST PLACE" amount="30,00,000"  />
        <Prize mainIcon={<Trophy size="md"/>} mainColor="gray" place="1ST PLACE" amount="30,00,000"  />
        <Prize mainIcon={<Trophy size="md"/>} mainColor="orange" place="1ST PLACE" amount="30,00,000"  />
    </div>
}