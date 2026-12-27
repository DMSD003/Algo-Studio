import { useState, useEffect } from "react";

const StatisticsPanel = ({steps, currentStepIndex}) => {

    const currentStep = steps[currentStepIndex];// Current step in the sorting process

    // Following the currentStepIndex, we count the number of comparisons and swaps that have been made so far in the sorting process. We also calculate the memory access based on these counts. The progression percentage is calculated based on the current step index and the total number of steps. If there are no steps, a message is displayed prompting the user to generate an array and start the sorting process. Otherwise, the statistics are displayed in a styled panel.
    let compareCount = 0;
    let swapCount = 0;
    
    for (let i = 0; i <= currentStepIndex; i++) {
        if (steps[i]?.type === "Compare") compareCount++;
        if (steps[i]?.type === "Swap") swapCount++;
    }

    const memoryAcces = (compareCount * 8) + (swapCount * 16); // 8 bits to read and 16 bits to write

    const progressionPercent = steps.length > 0 ? Math.round((currentStepIndex / (steps.length - 1)) * 100) : 0;

    if (!steps || steps.length === 0) {
        return (
            <div className="h-full w-full bg-white/[0.02] backdrop-blur-md border border-white/[0.05] rounded-2xl p-6 text-slate-200 flex flex-col justify-between space-y-8
             before:absolute before:inset-10 before:-z-10 before:bg-emerald-500/10 before:blur-3xl before: rounded-lg">Generate an array and click on Start to see statistics</div>
        )
    }

    return (
        <div className="h-full w-full bg-white/[0.02] backdrop-blur-md border border-white/[0.05] rounded-2xl p-4 text-slate-200 flex flex-col justify-between space-y-8
             before:absolute before:inset-10 before:-z-10 before:bg-emerald-500/10 before:blur-3xl before: rounded-lg">
                <h3 className="text-xl font-bold mb-3 text-white">Statistics</h3>
                <h4 className="text-lg font-semibold mb-4 text-emerald-300">Comparitions: {compareCount}</h4>
                <h4 className="text-lg font-semibold mb-4 text-emerald-300">Swaps: {swapCount}</h4>
                <h4 className="text-lg font-semibold mb-4 text-emerald-300">Progression: {progressionPercent}%</h4>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-2 flex flex-row space-x-2">
                    <div className="h-full bg-emerald-500 transition-all duration-100 rounded-full" style={{width: `${progressionPercent}%`}} />
                    <h4 className="text-lg font-semibold mb-4 text-emerald-300"></h4>

                </div>
                <h4 className="text-lg font-semibold mb-4 text-emerald-300">Memory acces: {memoryAcces.toLocaleString()} B</h4>
        </div>
    )
}
export default StatisticsPanel;