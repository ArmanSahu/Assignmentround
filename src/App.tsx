import { BattleCategory } from "./components/battleCategory"
import { PrizeFund } from "./components/prizefund"
import { Prizes } from "./components/prizes"
import { Information } from "./icons/information"




function App() {

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-4xl px-4 text-white mx-auto">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-red-600">
            2026 Season
          </p>
          <div className="text-2xl font-bold">
            <span >Prize </span>
            <span className="text-red-600">Pool</span>
          </div>
        </div>
        <div className="max-w-md text-sm mt-4 text-white/80">
          <p>
            Complete for significant prize funds across both championship categories.Top teams take home major rewards
          </p>
        </div>
        <div className="flex gap-2 mt-3 mb-3">
          <p>Robot Battle 110 kg</p>
          <p>Mini Robot Battle 115kg</p>
        </div>
        <Prizes />
        <div className="flex gap-2 mt-2">
        <BattleCategory />
        <BattleCategory />
        </div>
      </div>
    </div>
  )
}

export default App


//  <div className="m-3 border border-red-600 border-l-4 rounded-xs">
//         <PrizeFund mainIcon={<Information size="sm"/>}   />
//       </div>