import type { AddOnKey, PlanKey } from "../types";

interface SummaryProps {
    currentStep: number;
    setCurrentStep: (step: number) => void;
    selectedPlan: PlanKey;
    isYearly: boolean;
    selectedAddOns: AddOnKey[];
    setConfirmed: (value: boolean) => void;
}


const Summary = ({ currentStep, setCurrentStep, selectedPlan, setConfirmed, isYearly, selectedAddOns }: SummaryProps) => {
    const plans = {
        arcade: { name: "Arcade", monthly: 9, yearly: 90 },
        advanced: { name: "Advanced", monthly: 12, yearly: 120 },
        pro: { name: "Pro", monthly: 15, yearly: 150 },
    };  
    const plan = plans[selectedPlan]
    const addOns = {
        Online_service: { name: "Online service", monthly: 1, yearly: 10 },
        Storage: { name: "Larger storage", monthly: 2, yearly: 20 },
        Theme: { name: "Customizable Profile", monthly: 2, yearly: 20 },
    };
    const total = (isYearly ? plan.yearly : plan.monthly) + 
        selectedAddOns.reduce((acc, addOnId) => {
        const addOn = addOns[addOnId as keyof typeof addOns]
        return acc + (isYearly ? addOn.yearly : addOn.monthly)
    }, 0)


  return (
    <div>
        <h1 className="text-3xl font-bold">Finish up</h1>
        <p className="text-gray-400 mb-4">Double-check everything looks OK before confirming.</p>
        <div className="border rounded-md p-4 bg-gray-100 border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <p className="font-bold">{plan.name} ({isYearly ? "Yearly" : "Monthly"})</p>
                    <button className="text-sm text-gray-500 underline" onClick={() => setCurrentStep(2)}>Change</button>
                </div>
                <p className="font-bold">{isYearly ? `$${plan.yearly}/yr` : `$${plan.monthly}/mo`}</p>
            </div>
            <hr />
            <div>
                {selectedAddOns.map((addOnId) => {
                    const addOn = addOns[addOnId as keyof typeof addOns]
                    return (
                        <div key={addOnId} className="flex items-center justify-between mt-4">
                            <p className="text-gray-500">{addOn.name}</p>
                            <p className="font-bold">{isYearly ? `+$${addOn.yearly}/yr` : `+$${addOn.monthly}/mo`}</p>
                        </div>
                    )
                })}
            </div>
        </div>
        <div className="flex items-center justify-between mt-4 px-4">
            <p className="text-gray-500">Total (per {isYearly ? "year" : "month"})</p>
            <p className="text-indigo-600 font-bold text-lg">+${total}/{isYearly ? "yr" : "mo"}</p>
        </div>
        <div className="flex justify-between mt-44">
            <button
                className="font-semibold text-gray-500 px-6 py-2 rounded-md hover:text-black transition-colors"
                onClick={() => setCurrentStep(currentStep - 1)}
            >
                Go Back
            </button>
            <button
                className="bg-blue-300 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors"
                 onClick={() => setConfirmed(true)}
            >
                Confirm
            </button>
      </div>
    </div>
  )
}

export default Summary
