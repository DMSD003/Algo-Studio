import { useState,useEffect } from "react";

export default function ControlPanel({steps, playing, onPlay, onPause, onSpeedChange, onNext, onPrevious, currentStepIndex, speed}) {

    
    const handleSpeedChange = (newSpeed) => {
        onSpeedChange({speed: newSpeed});
    }

    return (
        <div className="control-panel w-full h-full bg-white/[0.02] backdrop-blur-md border border-white/[0.05] rounded-xl p-5 shadow-2xl flex flex-row justify-center items-center space-x-4">
            <button
                onClick={onPrevious}
                disabled={currentStepIndex ===0 || playing}
                className="bg-[#030712] text-white px-4 py-2 font-base rounded-md placeholder:text-slate-500 border  focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:opacity-30 disabled-cursor-not-allowed"
            >
                Previous Step
            </button>
            <button
                onClick={!playing ? onPlay : onPause}
                className={`font-bold py-2 px-4 rounded transition-colors ${playing ? 'bg-red-600 text-slate-300 hover:bg-red-500' : 'bg-green-600 text-slate-300 hover:bg-green-500'}`}
            >
                {playing ? 'Pause' : 'Play'}
            </button>
            <button
                onClick={onNext}
                disabled={steps.length === 0 || currentStepIndex === steps.length - 1 || playing}
                className="bg-[#030712] text-white px-4 py-2 font-base rounded-md placeholder:text-slate-500 border  focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:opacity-30 disabled-cursor-not-allowed"
            >
                Next Step
            </button>
            <div className="ml-4">
                <label className="block text-sm font-medium mb-1">Speed (ms)</label>
                <input
                    type="range"
                    min="50"
                    max="1000"
                    value={speed}
                    onChange={(e) => handleSpeedChange(parseInt(e.target.value))}
                    className="bg-slate-600 text-slate-300 placeholder:text-slate-500 border border-slate-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>
        </div>
    );
}