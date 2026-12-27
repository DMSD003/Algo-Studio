

const CurrentStepDetails = ({currentStepIndex, steps}) => {

    const currentStep = steps[currentStepIndex] || {};
    const type = currentStep.type || "Initial";
    const compareIndex = currentStep.index || [];
    const snapshot = currentStep.snapshot || [];
    const message = currentStep.message || "";

    const [i, j] = compareIndex;

    if (steps.length === 0) {
        return (
            <div className="current-step-details h-fullw-full bg-[#0b1329] p-4 rounded-lg shadow-lg flex flex-col justify-between items-start space-x-7">
                <p className="text-xl font-bold ">Generate an array</p>
            </div>
        )
    }

    return (
        <div className="current-step-details h-fullw-full bg-[#0b1329] p-4 rounded-lg shadow-lg flex flex-col justify-between items-start space-x-7">
            <h2 className="text-xl font-bold mb-4">Current sorting step</h2>
            <p className="step-type text-pink-500 font-bold text-2xl">{type}</p>
            {/*<p className="operation">
                {type === "Initial" ? "Click on Start to see sorting steps operations" : `${type} ${i} and ${j} ` }
            </p>*/}
            <p>{message}</p>
        </div>
    )
}
export default CurrentStepDetails;