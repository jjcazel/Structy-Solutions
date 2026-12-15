## count subarray product

Write a function that takes in an array of positive integers and a target product. The function should return the number
of subarrays that have a total product strictly less than the target.

#### test_00:

```js
countSubarrayProduct([2, 4, 3, 10], 31); // -> 8
// the 8 subarrays that have a product less than 31 are:
// [2] 
// [4] 
// [2, 4] 
// [3]
// [4, 3]
// [2, 4, 3]
// [3, 10]
// [10]
```

#### test_01:

```js
countSubarrayProduct([1, 2, 3, 4, 5, 6], 20); // -> 10
```

#### test_02:

```js
countSubarrayProduct([2, 1, 1, 2, 3, 4, 5, 6], 8); // -> 17
```

#### test_03:

```js
countSubarrayProduct([1, 2, 3, 1, 10, 1, 1, 1, 1, 2, 1, 15, 2, 1, 1, 1, 1, 1, 5, 1], 20); // -> 79
```

#### test_04:

```js
countSubarrayProduct([5, 10, 15], 5); // -> 0
```

#### test_05:

```js
countSubarrayProduct([3, 3, 3], 1); // -> 0
```

#### test_06:

```js
countSubarrayProduct([4], 1); // -> 0
```