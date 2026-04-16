import {fibs, fibsRec} from "./fibonacci.js";

test("Fibonacci 2", () => {
    expect(fibs(2)).toStrictEqual([0, 1]);
});

test("Fibonacci 8", () => {
    expect(fibs(8)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});

test("Fibonacci 0 returns undefined", () => {
    expect(fibs(0)).toBe(undefined);
});

test("Fibonacci: negative integer returns undefined", () => {
    expect(fibs(-1)).toBe(undefined);
});

test("Fibonacci: float returns undefined", () => {
    expect(fibs(1.1)).toBe(undefined);
});

test("Fibonacci recursive 2", () => {
    expect(fibsRec(2)).toStrictEqual([0, 1]);
});

test("Fibonacci recursive 8", () => {
    expect(fibsRec(8)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});

test("Fibonacci recursive 0 returns undefined", () => {
    expect(fibsRec(0)).toBe(undefined);
});

test("Fibonacci recursive: negative integer returns undefined", () => {
    expect(fibsRec(-1)).toBe(undefined);
});

test("Fibonacci recursive: float returns undefined", () => {
    expect(fibsRec(1.1)).toBe(undefined);
});