import type { ReactElement } from "react"

interface PrizeType{
    mainColor: "yellow" | "gray" | "orange",
    mainIcon: ReactElement,
    place: string,
    amount: string
}

const CurrentColor = {
    yellow: "border-yellow-400 text-yellow-400",
    gray: "border-[#6a656c] text-gray-300",
    orange: "border-orange-400 text-orange-400 "
}



export const Prize = ({mainColor,mainIcon,place,amount}:PrizeType) => {
    return <div className={`py-5 px-12 bg-stone-900 flex flex-col justify-center items-center flex-1 border-t-8 border-2 ${CurrentColor[mainColor]} gap-1`}>
        <div>
            {mainIcon}
        </div>
        <p className="text-xs font-semibold mt-1">
            {place}
        </p>
        <div className="flex items-center flex-col text-4xl font-bold">
            {amount}
            <p className="text-xs font-medium text-white mt-1">
                RUSSIAN RUBLES
            </p>
        </div>
        
    </div>
}