const insertionSortSnapshot = (array) => {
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
    for(let i = 1; i < arr.length; i++) {

        let current = arr[i];
        let j = i - 1;

        while(j >= 0 && arr[j] > current) {
            steps.push({
                type: "Compare",
                index:  [j, j+1],
                sortedIndices: [...sortedIndices],
                snapshot: [...arr],
                message: `Comparing ${arr[j]} and ${arr[j+1]}`
            });

            arr[j + 1] = arr[j];
            j--;
        }

        arr[j+1] = current;

        steps.push({
            type: "Insert",
            index: [j+1],
            sortedIndices: [...sortedIndices],
            snapshot: [...arr],
            message: `Insered ${current} at its correct position: index ${j+1}`,
        });
    }

    steps.push({
        type: "sorted",
        snapshot: [...arr],
        sortedIndices: arr.map((_,idx) => idx),
        index: [],
        message: "Insertion sort complete!"
    });

    return steps;
}
export default insertionSortSnapshot;