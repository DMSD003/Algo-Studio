import { useState } from "react";

export default function VisualizationArea({steps, currentStepIndex, array}) {

    if(!steps || steps.length === 0) {
        return (
            <div className="w-full h-full flex items-end overflow-auto scrollbar-thin scrollbar-thumb-white/15 scrollbar-track-transparent hover:scrollbar-thumb-white/20 justify-center gap-2 p-4 rounded-lg">
                Generate an Array
            </div>
        );
    }

    const currentStep = steps[currentStepIndex] || {};
    //const {snapshot , index: activeIndices, sortedIndices} = currentStep;
    const snapshot = currentStep.snapshot || array || [];
    const activeIndices = currentStep.index || [];
    const sortedIndices = currentStep.sortedIndices || [];
    const pivot = currentStep.pivot || [];

    return (
        <div className="w-full h-full flex items-end overflow-auto scrollbar-thin scrollbar-thumb-white/15 scrollbar-track-transparent hover:scrollbar-thumb-white/20 justify-center gap-2 p-4 rounded-lg">
            {snapshot && snapshot.map((value, index) =>{
                
                let color = "bg-gradient-to-b from-cyan-300 to-[#2563eb]";

                if(activeIndices?.includes(index)) {
                    color = "bg-gradient-to-b from-yellow-200 via-amber-400 to-orange-700";
                }

                if(sortedIndices?.includes(index)) {
                    color = "bg-gradient-to-b from-green-300 via-emerald-500 to-green-800";
                }

                if(pivot?.includes(index)) {
                    color = "bg-gradient-to-b from-pink-300 via-rose-500 to-red-700";
                }

                return(
                        <>
                            <div >
                                <div key={index}>
                                    <span>{value}</span>
                                    <div className={`flex-1 rounded-t transition-all duration-300 ${color}`} style={{height: `${value * 3}px`}} />
                            </div>
                            </div>
                        </>
                    
                )
            })}
        </div>
    );
}
