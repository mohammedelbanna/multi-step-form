
import type { AddOnKey } from "../types";

interface AddOnsProps {
  setCurrentStep: (step: number) => void;
  currentStep: number;
  isYearly: boolean;
  selectedAddOns: AddOnKey[];
  setSelectedAddOns: (addOns: AddOnKey[]) => void;
}

const AddOns = ({ setCurrentStep, currentStep, isYearly, selectedAddOns, setSelectedAddOns }: AddOnsProps) => {

        const addOns: { id: AddOnKey; name: string; description: string; monthly: number; yearly: number }[] = [
            { id: "Online_service", name: "Online service", description: "Access to online games and features", monthly: 1, yearly: 10 },
            { id: "Storage", name: "Storage", description: "Extra cloud storage for your games", monthly: 2, yearly: 20 },
            { id: "Theme", name: "Theme", description: "Customize your gaming experience", monthly: 3, yearly: 30 }
        ]

  return (
    <div>
        <h1 className="text-3xl font-bold">Pick add-ons</h1>
        <p className="text-gray-400 mb-4">Add-ons help enhance your gaming experience.</p>
        <form action="" className="flex flex-col gap-4">
            <div >
                {addOns.map((addOn) => (
                    <button
                        key={addOn.id}
                        type="button"
                        className={`flex items-center gap-4 border rounded-md p-4 w-full text-left transition-colors mb-4
                        ${selectedAddOns.includes(addOn.id) ? "border-indigo-500 bg-indigo-50" : "border-gray-300 hover:border-indigo-500"}`}
                        onClick={() => {
                            if (selectedAddOns.includes(addOn.id)) {
                                setSelectedAddOns(selectedAddOns.filter((id) => id !== addOn.id))
                            } else {
                                setSelectedAddOns([...selectedAddOns, addOn.id])
                            }
                        }}
                    >
                    <input
                        type="checkbox"
                        checked={selectedAddOns.includes(addOn.id)}
                        onChange={() => {}}
                        className="w-5 h-5 accent-indigo-600"
                    />
                        <div className="flex-1">
                            <p className="font-bold">{addOn.name}</p>
                            <p className="text-gray-400 text-sm">{addOn.description}</p>
                        </div>
                            <p className="text-indigo-500 text-sm font-semibold">
                            {isYearly ? `+$${addOn.yearly}/yr` : `+$${addOn.monthly}/mo`}
                            </p>
                    </button>
                ))}
            </div>
        </form>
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

export default AddOns
