import { Trophy } from "../icons/trophy"


export const BattleCategory = () => {
    return <div className="max-w-3xl mx-auto ">
        <div className="flex gap-3 justify-start items-center bg-red-600 p-4">
            <div className="p-2 border-red-500 border">
                <Trophy size="md" />
            </div>
            <div className="text-xs">
                <p>Main Category</p>
                <p>Robot Battle</p>
            </div>
        </div>
        <div className="bg-stone-900 p-4">
          <div className="text-white flex flex-wrap gap-2 ">
            <ItemsCard mainHeading="Team Size" subHeading="1-5 members" />
            <ItemsCard mainHeading="Robot Weight" subHeading="Up to 110 kg" />
            <ItemsCard mainHeading="Robot Dimensions" subHeading="150 * 150 * 200cm" />
            <ItemsCard mainHeading="Age" subHeading="10-17 years" />
          </div>
          <div className="mt-2 text-white text-sm">
            Teams design power combact robots equiped with weapons
          </div>
          <div className="border border-red-600 text-red-500 w-fit px-3 py-1 mt-2 bg-black rounded-sm">
             Rulebook
          </div>
        </div>
    </div>
}


const ItemsCard = ({mainHeading,subHeading}:{
    mainHeading: string,
    subHeading: string
}) => {
    return <div className="bg-black px-2 py-1 text-sm rounded-sm min-w-90 max-w-full">
        <p>
            {mainHeading}
        </p>
        <p>
            {subHeading}
        </p>
    </div>
}