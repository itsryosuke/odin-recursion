import { mergeSort } from "./mergeSort.js";

test("Sorts empty array", () => {
    expect(mergeSort([])).toStrictEqual([]);
});

test("Sorts array of 1 element", () => {
    expect(mergeSort([73])).toStrictEqual([73]);
});

test("Sorts already sorted array", () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toStrictEqual([1, 2, 3, 4, 5]);
});

test("Sorts array", () => {
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});

test("Sorts array 2", () => {
    expect(mergeSort([105, 79, 100, 110])).toStrictEqual([79, 100, 105, 110]);
});