import AddOns from "./component/AddOns"
import SelectPlan from "./component/SelectPlan"
import Sidebar from "./component/Sidebar"
import Summary from "./component/Summary"
import thanks from "./component/images/icon-thank-you.svg"
import { useState } from "react"
import type { AddOnKey, PlanKey } from "./types"

function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const [errors, setErrors] = useState({ name: "", email: "", phone: "" })
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" })
  const [isYearly, setIsYearly] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>("arcade")
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnKey[]>([])
  const [isConfirmed, setIsConfirmed] = useState(false)

  const handleNext = () => {
    const newErrors = { name: "", email: "", phone: "" }
    if (!formData.name) newErrors.name = "This field is required"
    if (!formData.email) newErrors.email = "This field is required"
    if (!formData.phone) newErrors.phone = "This field is required"
    setErrors(newErrors)
    if (!newErrors.name && !newErrors.email && !newErrors.phone) {
      setCurrentStep(currentStep + 1)
    }
  }

  return (
    <div className="font-ubuntu min-h-screen bg-slate-100 md:flex md:items-center md:justify-center">
      <div className="bg-white md:rounded-2xl md:shadow-lg md:p-4 md:w-[1200px] md:min-h-[600px] flex flex-col md:flex-row min-h-screen">
        <Sidebar currentStep={currentStep} />
        <div className="flex flex-col gap-2 p-6 md:p-10 flex-1 md:ml-20">

          {currentStep === 1 && (
            <div className="flex flex-col flex-1">
              <h1 className="text-2xl font-bold">Personal Info</h1>
              <p className="text-gray-400 mb-4">Please provide your name, email address and phone number.</p>
              <form action="">
                <div className="flex flex-col gap-8 mt-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-bold">Name</label>
                    {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
                    <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} type="text" placeholder="e.g. Stephen King" className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-bold">Email Address</label>
                    {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}
                    <input value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} type="email" placeholder="e.g. stephenking@email.com" className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-bold">Phone Number</label>
                    {errors.phone && <span className="text-red-500 text-sm">{errors.phone}</span>}
                    <input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} type="tel" placeholder="e.g. 123-456-7890" className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300" />
                  </div>
                </div>
              </form>
              <div className="flex justify-end mt-auto pt-10">
                <button className="bg-indigo-900 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors" onClick={handleNext}>Next Step</button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <SelectPlan selectedPlan={selectedPlan} setSelectedPlan={setSelectedPlan} setIsYearly={setIsYearly} isYearly={isYearly} currentStep={currentStep} setCurrentStep={setCurrentStep} />
          )}

          {currentStep === 3 && (
            <AddOns selectedAddOns={selectedAddOns} setSelectedAddOns={setSelectedAddOns} isYearly={isYearly} currentStep={currentStep} setCurrentStep={setCurrentStep} />
          )}

          {currentStep === 4 && (
            isConfirmed ? (
              <div className="flex flex-col items-center justify-center flex-1">
                <div className="bg-pink-100 rounded-full p-6 mb-6">
                  <img src={thanks} alt="Thank you" />
                </div>
                <h1 className="text-3xl font-bold mb-4">Thank you!</h1>
                <p className="text-gray-400 text-center">Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need support, please feel free to email us at support@loremgaming.com.</p>
              </div>
            ) : (
              <Summary currentStep={currentStep} setCurrentStep={setCurrentStep} selectedPlan={selectedPlan} isYearly={isYearly} selectedAddOns={selectedAddOns} setConfirmed={setIsConfirmed} />
            )
          )}

        </div>
      </div>
    </div>
  )
}

export default App
