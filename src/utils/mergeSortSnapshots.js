export default function mergeSortSnapshots(array) {
  const arr = [...array];
  const steps = [];
  const n = arr.length;

  steps.push({
    type: "Initial",
    snapshot: [...arr],
    sortedIndices: [],
    index: [],
    message: "Initial array"
  });

  if (n <= 1) {
    steps.push({
      type: "sorted",
      snapshot: [...arr],
      sortedIndices: arr.map((_, idx) => idx),
      index: [],
      message: "Merge Sort complete!"
    });
    return steps;
  }

  // merge subarrays arr[l..m-1] and arr[m..r-1], recording steps using global indices
  function merge(l, m, r) {
    const left = arr.slice(l, m);
    const right = arr.slice(m, r);
    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
      // compare global indices l+i and m+j
      steps.push({
        type: "Compare",
        index: [l + i, m + j],
        sortedIndices: [],
        snapshot: [...arr],
        message: `Comparing ${left[i]} and ${right[j]}`
      });

      if (left[i] <= right[j]) {
        arr[k] = left[i++];
      } else {
        arr[k] = right[j++];
      }

      steps.push({
        type: "Write",
        index: [k],
        sortedIndices: [],
        snapshot: [...arr],
        message: `Wrote value at index ${k}`
      });
      k++;
    }

    while (i < left.length) {
      arr[k++] = left[i++];
      steps.push({
        type: "Write",
        index: [k - 1],
        sortedIndices: [],
        snapshot: [...arr],
        message: "Left remainder"
      });
    }

    while (j < right.length) {
      arr[k++] = right[j++];
      steps.push({
        type: "Write",
        index: [k - 1],
        sortedIndices: [],
        snapshot: [...arr],
        message: "Right remainder"
      });
    }
  }

  // iterative bottom-up merge sort to keep indices simple
  for (let width = 1; width < n; width *= 2) {
    for (let i = 0; i < n; i += 2 * width) {
      const l = i;
      const m = Math.min(i + width, n);
      const r = Math.min(i + 2 * width, n);
      merge(l, m, r);
    }
  }

  steps.push({
    type: "sorted",
    snapshot: [...arr],
    sortedIndices: arr.map((_, idx) => idx),
    index: [],
    message: "Merge Sort complete!"
  });

  return steps;
}