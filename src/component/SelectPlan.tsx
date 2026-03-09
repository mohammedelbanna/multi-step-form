import icon1 from "../assets/images/icon-arcade.svg"
import icon2 from "../assets/images/icon-advanced.svg"
import icon3 from "../assets/images/icon-pro.svg"
import type { PlanKey } from "../types"


interface SelectPlanProps {
  setCurrentStep: (step: number) => void;
  currentStep: number;
  isYearly: boolean;
  setIsYearly: (value: boolean) => void;
  selectedPlan: PlanKey;
  setSelectedPlan: (plan: PlanKey) => void;
}

const plans: { id: PlanKey; name: string; icon: string; monthly: number; yearly: number }[] = [
  { id: "arcade", name: "Arcade", icon: icon1, monthly: 9, yearly: 90 },
  { id: "advanced", name: "Advanced", icon: icon2, monthly: 12, yearly: 120 },
  { id: "pro", name: "Pro", icon: icon3, monthly: 15, yearly: 150 },
]

const SelectPlan = ({ setCurrentStep, currentStep, isYearly, setIsYearly, selectedPlan, setSelectedPlan }: SelectPlanProps) => {
  
  

  return (
    <div>
      <h1 className="text-3xl font-bold">Select your plan</h1>
      <p className="text-gray-400 mb-4">You have the option of monthly or yearly billing.</p>

      <div className="flex flex-row gap-4 mt-4">
        {plans.map((plan) => (
          <button
            key={plan.id}
            className={`border rounded-md p-4 w-full text-left transition-colors mb-4
              ${selectedPlan === plan.id ? "border-indigo-500 bg-indigo-50" : "border-gray-300 hover:border-indigo-500"}`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            <img src={plan.icon} alt={plan.name} className="mb-16" />
            <h2 className="font-bold text-lg">{plan.name}</h2>
            <p className="text-gray-400 text-sm">
              {isYearly ? `$${plan.yearly}/yr` : `$${plan.monthly}/mo`}
            </p>
            {isYearly && <p className="text-indigo-900 text-xs font-semibold mt-1">2 months free</p>}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 border border-gray-300 rounded-md px-4 py-4 mt-4 w-full justify-center bg-gray-100">
        <span className={`font-semibold text-sm ${!isYearly ? "text-indigo-900" : "text-gray-400"}`}>Monthly</span>
        <div
          className="w-12 h-6 rounded-full cursor-pointer bg-indigo-900 relative"
          onClick={() => setIsYearly(!isYearly)}
        >
          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${isYearly ? "left-7" : "left-1"}`} />
        </div>
        <span className={`font-semibold text-sm ${isYearly ? "text-indigo-900" : "text-gray-400"}`}>Yearly</span>
      </div>

      <div className="flex justify-between mt-16">
        <button
          className="font-semibold text-gray-500 px-6 py-2 rounded-md hover:text-black transition-colors"
          onClick={() => setCurrentStep(currentStep - 1)}
        >
          Go Back
        </button>
        <button
          className="bg-blue-300 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors"
          onClick={() => setCurrentStep(currentStep + 1)}
        >
          Next Step
        </button>
      </div>
    </div>
  )
}

export default SelectPlan
