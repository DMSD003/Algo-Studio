export default function selectionSortSnapshots(array) {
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

  const n = arr.length;
  if (n <= 1) {
    steps.push({
      type: "sorted",
      snapshot: [...arr],
      sortedIndices: arr.map((_, idx) => idx),
      index: [],
      message: "Selection Sort complete!"
    });
    return steps;
  }

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      steps.push({
        type: "Compare",
        index: [minIdx, j],
        sortedIndices: [...sortedIndices],
        snapshot: [...arr],
        message: `Comparing ${arr[minIdx]} and ${arr[j]}`
      });

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        steps.push({
          type: "NewMin",
          index: [minIdx],
          sortedIndices: [...sortedIndices],
          snapshot: [...arr],
          message: `New min at index ${minIdx}`
        });
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push({
        type: "Swap",
        index: [i, minIdx],
        sortedIndices: [...sortedIndices],
        snapshot: [...arr],
        message: `Swapped indices ${i} and ${minIdx}`
      });
    } else {
      steps.push({
        type: "No swap",
        index: [i],
        sortedIndices: [...sortedIndices],
        snapshot: [...arr],
        message: "No swap needed"
      });
    }

    sortedIndices.push(i);
    steps.push({
      type: "Progress",
      index: [],
      sortedIndices: [...sortedIndices],
      snapshot: [...arr],
      message: `Element placed at index ${i}`
    });
  }

  steps.push({
    type: "sorted",
    snapshot: [...arr],
    sortedIndices: arr.map((_, idx) => idx),
    index: [],
    message: "Selection Sort complete!"
  });

  return steps;
}