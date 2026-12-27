export default function bubbleSortSnapShots(array) {
    const arr = [...array];
    const steps = [];
    let sortedIndices = [];

    steps.push({
        type: "Initial",
        snapshot: [...arr],
        sortedIndices: [],
        index: [],
        message: "Initial array"
    });

    for(let i = 0; i < arr.length - 1; i++) {
        for(let j = 0; j < arr.length - 1 - i; j++) {

            steps.push({
                type: "Compare",
                index:  [j, j+1],
                sortedIndices: [...sortedIndices],
                snapshot: [...arr],
                message: `Comparing ${arr[j]} and ${arr[j+1]}`
            });

            if ( arr[j] > arr[j+1]) {

                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;

                steps.push({
                    type: "Swap",
                    index: [j, j+1],
                    sortedIndeces: [...sortedIndices],
                    snapshot: [...arr],
                    message: `swap done`
                });
            } else {
                steps.push({
                    type: "No swap for",
                    index: [j, j+1],
                    sortedIndeces: [...sortedIndices],
                    snapshot: [...arr],
                    message: "No swap needed"
                });
            }

            sortedIndices.push(arr.length - 1 - i);
         }      

         
        steps.push({
            type: "sorted",
            index: [],
            sortedIndeces: arr.map((_,idx) => idx),
            snapshot: [...arr],
            message: "Good position"
        });
    }
    return steps;
}