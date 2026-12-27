import React, { useState } from "react";
import { createPortal } from "react-dom";
import quickSortSnapshots from "../utils/quickSortSnapshots";

// Dictionnary of Algorithms and thier details

const ALGO_DATA = {
    bubbleSort: {
        title: "Bubble Sort",
        description: "Bubble sort is a sorting algorithm that compares two adjacent elements and swap then when it's necessary. The higher element bubbles at the end of the array at every round.",
        characteristics: [
            "Simple to understand.",
            "Easy to implement.",
            "Inefficient on large datasets (O(n²))."
        ],
        stable: "yes",
        javaScriptCode: `
        function bubbleSort(arr) {
          const a = [...arr];

          for (let i = 0; i < a.length - 1; i++) {

            for (let j = 0; j < a.length - 1 - i; j++) {

                if (a[j] > a[j + 1]) {

                    [a[j], a[j + 1]] = [a[j + 1], a[j]];
                }
            }
          }

          return a;
        }`,
        pytonCode: `
        def bubbleSort(arr):
            a = [:]

            for i in range(len(a) - 1):
                for j in range(len(a) - 1 - i):
                    if a[j] > a[j + 1]:
                    a[j], a[j + 1] = a[j + 1], a[j]

            return a
        `
    },
    insertionSort: {
        title: "Insertion Sort",
        description: "Insertion Sort is a simple sorting algorithm that builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.",
        characteristics: [
            "Simple to understand.",
            "Efficient for small datasets.",
            "In-place sorting algorithm."
        ],
        stable: "yes",
        javaScriptCode: `
        function insertionSort(arr) {
          const a = [...arr];

          for (let i = 1; i < a.length; i++) {
            let current = a[i];
            let j = i - 1;

            while (j >= 0 && a[j] > current) {
              a[j + 1] = a[j];
              j--;
            }

            a[j + 1] = current;
          }

          return a;
        }`,
        pytonCode: `
        def insertionSort(arr):
            a = [:]

            for i in range(1, len(a)):
                current = a[i]
                j = i - 1

                while j >= 0 and a[j] > current:
                    a[j + 1] = a[j]
                    j -= 1

                a[j + 1] = current

            return a
        `
    },
    mergeSort: {
        title: "Merge Sort",
        description: "Merge Sort is an efficient, stable, divide-and-conquer sorting algorithm. It divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.",
        characteristics: [
            "Efficient for large datasets.",
            "Stable sorting algorithm.",
            "Divide-and-conquer approach."
        ],
        stable: "yes",
        javaScriptCode: `
        function mergeSort(arr) {
          if (arr.length <= 1) {
            return arr;
          }

          const mid = Math.floor(arr.length / 2);
          const left = mergeSort(arr.slice(0, mid));
          const right = mergeSort(arr.slice(mid));

          return merge(left, right);
        }

        function merge(left, right) {
          const merged = [];
          let i = 0;
          let j = 0;

          while (i < left.length && j < right.length) {
            if (left[i] < right[j]) {
              merged.push(left[i]);
              i++;
            } else {
              merged.push(right[j]);
              j++;
            }
          }

          return merged.concat(left.slice(i)).concat(right.slice(j));
        }`,
        pytonCode: `
        def mergeSort(arr):
            if len(arr) <= 1:
                return arr

            mid = len(arr) // 2
            left = mergeSort(arr[:mid])
            right = mergeSort(arr[mid:])

            return merge(left, right)

        def merge(left, right):
            merged = []
            i, j = 0, 0

            while i < len(left) and j < len(right):
                if left[i] < right[j]:
                    merged.append(left[i])
                    i += 1
                else:
                    merged.append(right[j])
                    j += 1

            merged.extend(left[i:])
            merged.extend(right[j:])

            return merged
        `
    },
    selectionSort: {
        title: "Selection Sort",
        description: "Selection Sort is a simple sorting algorithm that divides the input array into two parts: the subarray of items already sorted, which is built up from left to right at the front (left) of the array, and the subarray of items remaining to be sorted that occupy the rest of the array.",
        characteristics: [
            "Simple to understand and implement.",
            "In-place sorting algorithm.",
            "Not stable."
        ],
        stable: "no",
        javaScriptCode: `
        function selectionSort(arr) {
          for (let i = 0; i < arr.length - 1; i++) {
            let minIndex = i;
            for (let j = i + 1; j < arr.length; j++) {
              if (arr[j] < arr[minIndex]) {
                minIndex = j;
              }
            }
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
          }
          return arr;
        }`,
        pytonCode: `
        def selectionSort(arr):
            for i in range(len(arr)):
                minIndex = i
                for j in range(i + 1, len(arr)):
                    if arr[j] < arr[minIndex]:
                        minIndex = j
                arr[i], arr[minIndex] = arr[minIndex], arr[i]
            return arr
        `
    },
    quickSort: {
        title: "Quick Sort",
        description: "Quick Sort is an efficient, in-place sorting algorithm that uses a divide-and-conquer approach to sort elements. It works by selecting a 'pivot' element from the array and partitioning the other elements into two sub-arrays according to whether they are less than or greater than the pivot.",
        characteristics: [
            "Efficient for large datasets.",
            "In-place sorting algorithm.",
            "Not stable."
        ],
        stable: "no",
        javaScriptCode: `
        function quickSort(arr, low = 0, high = arr.length - 1) {
          if (low < high) {
            const pivotIndex = partition(arr, low, high);
            quickSort(arr, low, pivotIndex - 1);
            quickSort(arr, pivotIndex + 1, high);
          }
          return arr;
        }

        function partition(arr, low, high) {
          const pivot = arr[high];
          let i = low - 1;

          for (let j = low; j < high; j++) {
            if (arr[j] < pivot) {
              i++;
              [arr[i], arr[j]] = [arr[j], arr[i]];
            }
          }
          [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
          return i + 1;
        }`,
        pytonCode: `
        def quickSort(arr, low=0, high=None):
            if high is None:
                high = len(arr) - 1

            if low < high:
                pivotIndex = partition(arr, low, high)
                quickSort(arr, low, pivotIndex - 1)
                quickSort(arr, pivotIndex + 1, high)
            return arr

        def partition(arr, low, high):
            pivot = arr[high]
            i = low - 1

            for j in range(low, high):
                if arr[j] < pivot:
                    i += 1
                    arr[i], arr[j] = arr[j], arr[i]
            arr[i + 1], arr[high] = arr[high], arr[i + 1]
            return i + 1
        `
    }
};

const AlgorithmDetails = ({algorithm}) => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCopied, setIsCopied] = useState(false);
    const [isJsActive, setIsJsActive] = useState(true);
    const [isPyActive, setIsPyActive] = useState(false);

    // If any algorithm is selected yet in the configs
    if(!algorithm || !ALGO_DATA[algorithm]) {
        return  (
            <div className="w-full h-full space-y-4 flex flex-col justify-center items-center p-4 bg-slate-800 rounded-lg border-white/40">
                Choose an algorithm in the cofiguration panel to see its information here
            </div>
        )
    }

    // Retrieve data of the current algorithm
    const currentAlgo = ALGO_DATA[algorithm];

    // The function to handle the copy
    const handleCopy = async () => {
        try {
            if (isJsActive === true) {
                await navigator.clipboard.writeText(currentAlgo.javaScriptCode);
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000);
            }
            if (isPyActive === true) {
                await navigator.clipboard.writeText(currentAlgo.pytonCode);
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000);
            }
            
        } catch (err) {
            console.error("Failed to copy the text:", err);
        }
    };
    const handleActivePy = () => {
        setIsJsActive(false);
        setIsPyActive(true);
    };

    const handleActiveJs = () => {
        setIsPyActive(false);
        setIsJsActive(true);
    }

   return (
    <div className="algo-details-container h-98 w-full bg-white/[0.02] overflow-x-auto scrollbar-thin scrollbar-thumb-white/15 scrollbar-track-transparent hover:scrollbar-thumb-white/20 backdrop-blur-md border border-white/[0.05] rounded-lg p-6 text-slate-200 flex flex-col justify-between">
        <div>
            <h3 className="text-xl font-bold mb-1 text-white">About the algorithm</h3>
            <h4 className="text-lg font-semibold mb-4 text-purple-400">{currentAlgo.title}</h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">{currentAlgo.description}</p>
            <p className="font-semibold text-slate-300 mb-2">Characteristics:</p>
            <ul className="list pl-5 space-y-1 text-sm text-slate-400 mb-6">
                {currentAlgo.characteristics.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
        <button 
            onClick={() => setIsModalOpen(true)}
            className="self-start px-4 py-2 text-xs font-medium text-slate-300 bg-white/[0.05] border border-white/[0.1] rounded-lg hover:text-white hover:bg-white/[0.1] transition-all duration-200">
                See pseudo-code
        </button>

        {isModalOpen && createPortal(
            <div className="h-screen w-full fixed overflow-auto inset-0 z-50 flex items-center justify-center p-4">
                <div className="absolute inset-0  bg-black/70 backdrop-blur-md border border-white/[0.1] rounded-2xl p-6 shadow-2xl z-10 flex flex-col max-h-[90vh]">
                    <button className="absolute top-4 right-4 text-slate-400 hover:text-white text-base" onClick={() => setIsModalOpen(false)}>Close</button>
                    <h3 className="text-lg font-bold text-white mb-1">{currentAlgo.title}</h3>
                    <div className="relative flex-1 overflow-hidden flex flex-col bg-[#030712] rounded-xl border border-white/[0.05]">
                        <button onClick={handleCopy} className={`absolute top-3 right-3 px-2.5 py-1 text-[10px] font-semibold rounded transition-all duration-200 ${
                            isCopied 
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-white/[0.05] text-slate-400 hover:bg-white/[0.1] hover:text-white border border-white/[0.05]"
                        }`}>{isCopied ? "Copied" : "Copy"}
                        </button>
                        <div className="flex flex-row mb-2">
                            <button className={`absolute top-3 left-3  px-2.5 py-1 text-[10px] font-semibold rounded transition-all duration-200 ${
                                isJsActive
                                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                    : "bg-white/[0.05] text-slate-400 hover:bg-white/[0.1] hover:text-white border border-white/[0.05]"
                            }`} onClick={handleActiveJs}>JavaScript Code</button>
                            <button className={`absolute top-3 left-30  px-2.5 py-1 text-[10px] font-semibold rounded transition-all duration-200 ${
                                isPyActive
                                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                    : "bg-white/[0.05] text-slate-400 hover:bg-white/[0.1] hover:text-white border border-white/[0.05]"
                            }`} onClick={handleActivePy}>Python Code</button>
                        </div>
                        <pre className="p-3 mb-10 overflow-auto  text-emerald-400 font-mono text-xs leading-relaxed h-full max-h-[50vh]">{isJsActive === true ? currentAlgo.javaScriptCode : currentAlgo.pytonCode}</pre>
                        
                    </div>
                </div>
            </div>,
            document.body
        )}
    </div>
   )
}
export default AlgorithmDetails;



        
    
        