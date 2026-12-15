## max ones with single flip

Write a function that takes in a string containing only '0's and '1's. The function should return the length of the longest consecutive streak of '1's possible if you are allowed to change at most one '0' into a '1'.

#### test_00:

```js
maxOnesWithSingleFlip("10110110"); // -> 5
// flipping the second 0 will give us the longest streak of 1s
```

#### test_01:

```js
maxOnesWithSingleFlip("011101101111"); // -> 7
```

#### test_02:

```js
maxOnesWithSingleFlip("111"); // -> 3
```

#### test_03:

```js
maxOnesWithSingleFlip("01101"); // -> 4
```

#### test_04:

```js
maxOnesWithSingleFlip("10110111011110111011111"); // -> 9
```
