import { useState } from "react";

export default function ConfigPanel({onGenerate}) {

    // State variables to hold the configuration values for the array size, minimum value, maximum value, selected algorithm, and a flag indicating whether the array is being generated. The initial values are set to 10 for array size, 1 for minimum value, 100 for maximum value, "bubbleSort" for the algorithm, and false for the generating flag.
    const [arraySize, setArraySize] = useState(10);
    const [minValue, setMinValue] = useState(1);
    const [maxValue, setMaxValue] = useState(100);
    const [algorithm, setAlgorithm] = useState("bubbleSort");
    const [generating, setGenerating] = useState(false);

    // Lifting state up: The handleGenerateArr function is called when the "Generate Array" button is clicked. It sets the generating flag to true and calls the onGenerate function passed as a prop, passing an object containing the current configuration values (array size, minimum value, maximum value, selected algorithm, and generating flag) to the parent component for further processing.
    const handleGenerateArr = () => {
        setGenerating(true);
        onGenerate({
            size: arraySize,
            min: minValue,
            max: maxValue,
            algorithm: algorithm,
            isGenerating: generating
        });
    }

    const handleChangeAlgo = (e) => {
        setAlgorithm(e.target.value);
    }

    return (
        <div className="config-panel w-full h-full bg-white/[0.02] backdrop-blur-md border border-white/[0.05] rounded-xl p-3 shadow-2xl flex flex-col justify-between items-center space-x-1">
            <h2 className="text-xl font-bold mb-1">Configuration</h2>
            <div className="space-y-2 mx-auto flex flex-row justify-between items-center space-x-2">
                <div>
                    <label className="block text-sm font-medium mb-1">Array Size</label>
                    <input
                        type="range"
                        min="10"
                        max="100"
                        value={arraySize}
                        onChange={(e) => setArraySize(parseInt(e.target.value))}
                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-sm">{arraySize}</span>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Min Value</label>
                    <input
                        type="number"
                        min="0"
                        max={maxValue - 1}
                        value={minValue}
                        onChange={(e) => setMinValue(parseInt(e.target.value))}
                        className="bg-[#030712] text-white font-base rounded-md placeholder:text-slate-500 border border-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Max Value</label>
                    <input
                        type="number"
                        min={minValue + 1}
                        max="1000"
                        value={maxValue}
                        onChange={(e) => setMaxValue(parseInt(e.target.value))}
                        className="bg-[#030712] text-white font-base rounded-md placeholder:text-slate-500 border border-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Algorithm</label>
                    <select
                        value={algorithm}
                        onChange={handleChangeAlgo}
                        className="bg-[#030712] text-white font-base rounded-md placeholder:text-slate-500 border border-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        <option value="bubbleSort">Bubble Sort</option>
                        <option value="selectionSort">Selection Sort</option>
                        <option value="insertionSort">Insertion Sort</option>
                        <option value="mergeSort">Merge Sort</option>
                        <option value="quickSort">Quick Sort</option>
                    </select>
                </div>
                <button
                    onClick={handleGenerateArr}
                    className="
                        px-3 py-3 font-semibold text-white tracking-wide rounded-xl text-sm
                        bg-gradient-to-b from-fuchsia-400 via-purple-500 to-indigo-600
                        border-t border-fuchsia-300/40 border-b-2 border-indigo-950/80
                        shadow-[0_0_15px_rgba(168,58,247,0,0.4)] shadow-purple-500/20
                        transition-all duration-200 ease-out select-none
                        hover:brightness-110 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]
                        active:translate-y-0.5 active:scale-[0.98] active:shadow-inner"
                >
                    Generate Array
                </button>
            </div>
        </div>
    );
}