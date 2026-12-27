import ConfigPanel from '../Components/ConfigPanel.jsx';
import VisualisationArea from '../Components/VisualisationArea.jsx';
import CurrentStepPanel from '../Components/CurrentStepPanel.jsx';
import ControlPanel from '../Components/ControlPanel.jsx';
import { useState, useEffect } from "react";
import generateArray from '../utils/generateArray.js';
import bubbleSortSnapShots from '../utils/bubbleSortSnapshots.js';
import insertionSortSnapshots from '../utils/insertionSortSnapshopts.js';
import CurrentStepDetails from '../Components/CurrentStepDetails.jsx';
import mergeSortSnapshots from '../utils/mergeSortSnapshots.js';
import selectionSortSnapshots from '../utils/selectionSortSnapshots.js'
import quickSortSnapshots from '../utils/quickSortSnapshots.js';
import { setDragLock } from 'framer-motion';
import AlgorithmDetails from '../Components/AlgorithmDetails.jsx';
import ComplexityPanel from '../Components/ComplexityPanel.jsx';
import StatisticsPanel from '../Components/StatisticsPanel.jsx';


const Visualiser = () => {


        // ===================== ALL STATES =========================

        const [steps, setSteps] = useState([]); // Sorting steps arrays from differents algorithms
        const [algorithm ,setAlgorithm] = useState(""); // Choosen sorting steps
        const [array, setArray] = useState([]); // array generated after retieving configs data
        const [currentStepIndex, setCurrentStepIndex] = useState(0); // Current step index in the steps arrays
        const [playing, setPlaying] = useState(false); // Playing state for the sorting animation
        const [speed, setSpeed] = useState(100); // Speed of the sorting animation

        // Retrieve data from the configPanel (lifting stateup)
        const retrieveDataFromConfig = (configData) => {

                // Generating an disordered array
                const newArray = generateArray(configData.size, configData.min, configData.max) ;
                setAlgorithm(configData.algorithm);

                // Get sorting steps based on the sorting algorithm choosed in the config panel
                let generatedSteps = [];
                if (configData.algorithm === "bubbleSort") {
                        generatedSteps = bubbleSortSnapShots(newArray);
                } if (configData.algorithm === "insertionSort") {
                        generatedSteps = insertionSortSnapshots(newArray);
                } if (configData.algorithm === "mergeSort") {
                        generatedSteps = mergeSortSnapshots(newArray);
                } if (configData.algorithm === "selectionSort") {
                        generatedSteps = selectionSortSnapshots(newArray);
                } if (configData.algorithm === "quickSort") {
                        generatedSteps = quickSortSnapshots(newArray);
                }

                setArray(newArray);
                setSteps(generatedSteps);
                setCurrentStepIndex(0);
                setPlaying(false);

        };

        // Retrive the speed from the controlPanel
        const retriveSpeedFromControl = (controlData) => {
                setSpeed(controlData.speed);
        };

        
        // Handle the Next step click
        const onNext = () => {
                if (steps.length > 0 && currentStepIndex < steps.length - 1) {
                        setCurrentStepIndex((prev) => prev + 1);
                }
        };

        // Handle the previous step click
        const onPrevious = () => {
                if (currentStepIndex > 0) {
                        setCurrentStepIndex((prev) => prev - 1);
                }
        };

        // playing the sorting process
        const onPlay = () => {
                if (steps.length === 0) return;
                if (currentStepIndex === steps.length -1) {
                        setCurrentStepIndex(0); // To restart the animation if it's already at the end
                }
                setPlaying(true);
        };

        // Stop playing
        const onPause = () => {
                setPlaying(false);
        };

        // Handle the speed change
        const onSpeedChange = (newSpeed) => {
                setSpeed(newSpeed);
        };

        // The engine of the sorting animation
        useEffect(() => {
                let timer = null;

                if (playing && currentStepIndex < steps.length - 1) {
                        timer = setInterval(() => {
                                setCurrentStepIndex((prev) => prev + 1);
                        }, speed)
                } else if (currentStepIndex === steps.length - 1) {
                        setPlaying(false);
                }

                return () => clearInterval(timer);
        },[playing, currentStepIndex, steps.length, speed]);


        return (
                <div className='visualizer-page w-full h-full text-purple-400 grid grid-cols-[1fr_3fr_1fr] gap-4 items-start'>

                        <div className='space-y-1'>
                                <div >
                                        <ComplexityPanel algorithm={algorithm} />
                                </div>
                                <div>
                                        <StatisticsPanel steps={steps} currentStepIndex={currentStepIndex} />
                                </div>
                        </div>
                        <div className="config-panel mx-auto w-full h-fit ">
                                <ConfigPanel onGenerate={retrieveDataFromConfig} />
                                <VisualisationArea 
                                  steps={steps} 
                                  currentStepIndex={currentStepIndex}
                                  array={array} />
                                <div className='mb-2'><ControlPanel 
                                   steps={steps}
                                   playing={playing}
                                   onPlay={onPlay}
                                   onPause={onPause}
                                   onNext={onNext}
                                   onSpeedChange={retriveSpeedFromControl}
                                   onPrevious={onPrevious}
                                   currentStepIndex={currentStepIndex}
                                   speed={speed} /></div>
                                   
                        </div>
                        <div className='space-y-2'>
                                <div>
                                        <CurrentStepDetails currentStepIndex={currentStepIndex} steps={steps} />
                       
                                </div>
                                <div>
                                        <AlgorithmDetails algorithm={algorithm} />
                                </div>
                        </div>
                        
                        
                </div>
        )
}

export default Visualiser;