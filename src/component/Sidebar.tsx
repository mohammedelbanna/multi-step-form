interface SidebarProps {
  currentStep: number;
}


const steps = [
  { number: 1, label: "YOUR INFO" },
  { number: 2, label: "SELECT PLAN" },
  { number: 3, label: "ADD-ONS" },
  { number: 4, label: "SUMMARY" },
];

function Sidebar({ currentStep }: SidebarProps) {
  return (
    <>
      {/* Desktop */}
      <div
        className="hidden md:block relative rounded-xl p-8 w-64 min-h-[568px] overflow-hidden bg-[#483EFF]"
      >
        <img
          src="/images/bg-sidebar-desktop.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-10 flex flex-col gap-8">
          {steps.map((step) => (
            <div key={step.number} className="flex items-center gap-4">
              <button className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm
                ${currentStep === step.number ? "bg-blue-300 border-blue-300 text-black" : "border-white text-white"}`}>
                {step.number}
              </button>
              <div>
                <p className="text-blue-300 text-xs">STEP {step.number}</p>
                <p className="text-white font-bold text-sm">{step.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div
        className="md:hidden relative w-full h-[172px] flex justify-center gap-4 p-6 overflow-hidden bg-[#483EFF]"
      >
        <img
          src="/images/bg-sidebar-mobile.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {steps.map((step) => (
          <button
            key={step.number}
            className={`relative z-10 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm
              ${currentStep === step.number ? "bg-blue-300 border-blue-300 text-black" : "border-white text-white"}`}
          >
            {step.number}
          </button>
        ))}
      </div>
    </>
  );
}

export default Sidebar;
