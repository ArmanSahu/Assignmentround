import type { ReactElement } from "react"



export const PrizeFund = ({mainIcon}:{
    mainIcon: ReactElement
}) => {
    return <div className="flex items-center justify-between px-4 py-2 bg-stone-900 text-white">
        <div className="flex items-center gap-2">
            <div className="text-red-600 mt-1">
                {mainIcon}
            </div>
            <div className="text-sm font-semibold">
                Total prize fund
            </div>
        </div>
        <div className="flex gap-2 items-center">
            <p className="text-xl font-semibold text-red-500">60,00,000 </p>
            <span className="text-xs text-gray-400/70">RUB</span>
        </div>
    </div>
}