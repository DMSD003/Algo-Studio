export default function CurrentStepPanel({steps}) {

    const {type, index, snapshot, message } = steps;
    const [i, j] = index;

    if(!steps) {
        return (
            <div className="w-full h-full space-y-4 flex flex-col justify-center items-center p-4 bg-white/[0.02] backdrop-blur-md rounded-lg border-white/40">
                Click on Start to see steps of the sorting algorithm
            </div>
        )
    }

    return (
        <div className="w-full h-full space-y-4 flex flex-col justify-center items-center p-4 bg-slate-800 rounded-lg border-white/40">
            <div text-2xl font-semibold font-serif>Current step</div>
            <div text-2xl font-semibold font-serif>{type}</div>
            <div text-2xl font-semibold font-serif>comparing between indices {i} and {j} ({snapshot[i]} and {snapshot[j]})</div>
            <div text-2xl font-semibold font-serif>{message}</div>
        </div>
    )
} 