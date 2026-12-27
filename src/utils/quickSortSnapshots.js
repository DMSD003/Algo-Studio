export default function quickSortSnapshots(array) {
  const arr = [...array];
  const steps = [];
  const sortedIndices = [];

  steps.push({
    type: "Initial",
    snapshot: [...arr],
    sortedIndices: [],
    index: [],
    pivot: [],
    message: "Initial array"
  });

  if (arr.length <= 1) {
    steps.push({
      type: "sorted",
      snapshot: [...arr],
      sortedIndices: arr.map((_, idx) => idx),
      index: [],
      pivot: [],
      message: "Quick Sort complete!"
    });
    return steps;
  }

  function partition(left, right) {
    const pivot = arr[right];
    let i = left;

    steps.push({
      type: "Pivot",
      index: [right],
      pivot: [right],
      sortedIndices: [...sortedIndices],
      snapshot: [...arr],
      message: `Choose pivot ${pivot} at index ${right}`
    });

    for (let j = left; j < right; j++) {
      steps.push({
        type: "Compare",
        index: [j, right],
        pivot: [right],
        sortedIndices: [...sortedIndices],
        snapshot: [...arr],
        message: `Comparing ${arr[j]} and pivot ${pivot}`
      });

      if (arr[j] < pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({
          type: "Swap",
          index: [i, j],
          pivot: [right],
          sortedIndices: [...sortedIndices],
          snapshot: [...arr],
          message: `Swapped indices ${i} and ${j}`
        });
        i++;
      } else {
        steps.push({
          type: "No swap",
          index: [j],
          pivot: [right],
          sortedIndices: [...sortedIndices],
          snapshot: [...arr],
          message: `No swap for index ${j}`
        });
      }
    }

    [arr[i], arr[right]] = [arr[right], arr[i]];
    steps.push({
      type: "PivotPlaced",
      index: [i],
      pivot: [right],
      sortedIndices: [...sortedIndices, i],
      snapshot: [...arr],
      message: `Pivot ${arr[i]} placed at index ${i}`
    });

    sortedIndices.push(i);
    return i;
  }

  function quick(left, right) {
    if (left >= right) return;
    const p = partition(left, right);
    quick(left, p - 1);
    quick(p + 1, right);
  }

  quick(0, arr.length - 1);

  steps.push({
    type: "sorted",
    snapshot: [...arr],
    sortedIndices: arr.map((_, idx) => idx),
    index: [],
    pivot: [],
    message: "Quick Sort complete!"
  });

  return steps;
}