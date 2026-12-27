// Complexity data for different sorting algorithms
const COMPLEXITY_DATA = {
    bubbleSort: {
        bestCase: "O(n)",
        worstCase: "O(n²)",
        spaceComplexity: "O(1)",
        isStable: "Yes"
    },
    insertionSort: {
        bestCase: "O(n)",
        worstCase: "O(n²)",
        spaceComplexity: "O(1)",
        isStable: "Yes",
    },
    mergeSort: {
        bestCase: "O(n log n)",
        worstCase: "O(n log n)",
        spaceComplexity: "O(n)",
        isStable: "Yes",
    },
    selectionSort: {
        bestCase: "O(n²)",
        worstCase: "O(n²)",
        spaceComplexity: "O(1)",
        isStable: "No", 
    },
    quickSort: {
        bestCase: "O(n log n)",
        worstCase: "O(n²)",
        spaceComplexity: "O(log n)",
        isStable: "No",
    }
}

const ComplexityPanel = ({algorithm}) => {

    if (!algorithm) {
        return( 
            <div className="h-full w-full bg-white/[0.02] backdrop-blur-md border border-white/[0.05] rounded-2xl p-6 text-slate-200 flex flex-col justify-between
                before:absolute before:inset-10 before:-z-10 before:emerald-500/10 before:blur-3xl before: rounded-lg">Choose an algorithm in the configuration panel to see informations about its complexity
            </div>
        )
    }

    const currentAlgo = algorithm ? COMPLEXITY_DATA[algorithm]: null;
    return (
        <div className="h-full w-full bg-white/[0.02] backdrop-blur-md border border-white/[0.05] rounded-2xl p-6 text-slate-200 flex flex-col justify-between space-y-8
             before:absolute before:inset-10 before:-z-10 before:bg-emerald-500/10 before:blur-3xl before: rounded-lg">
                <h3 className="text-xl font-bold mb-3 text-white">Complexity</h3>
                <h4 className="text-lg font-semibold mb-4 text-emerald-200">Best Case: <span className="font-bold text-xl text-white">{currentAlgo.bestCase}</span></h4>
                <h4 className="text-lg font-semibold mb-4 text-crimson-200">Worst Case: <span className="font-bold text-xl text-white">{currentAlgo.worstCase}</span></h4>
                <h4 className="text-lg font-semibold mb-4 text-slate-400">Space: <span className="font-bold text-xl text-white">{currentAlgo.spaceComplexity}</span></h4>
                <h4 className="text-lg font-semibold mb-4 text-pink-200">Stable: <span className="font-bold text-xl text-yellow-200">{currentAlgo.isStable}</span></h4>
        </div>
    )
}
export default ComplexityPanel;