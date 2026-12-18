## count substring exactly k distinct

Write a function that takes in a string and a number k. The function should return the number of substrings that consist
of exactly k distinct characters.

#### test_00:

```js
countSubstringExactlyKDistinct("gattc", 3); // -> 3
// there are 3 substrings that consist of 3 distinct chars:
//  gat
//  gatt
//  attc   
```

#### test_01:

```js
countSubstringExactlyKDistinct("abacd", 3); // -> 3
```

#### test_02:

```js
countSubstringExactlyKDistinct("racetracks", 4); // -> 7
```

#### test_03:

```js
countSubstringExactlyKDistinct("pqpqs", 2); // -> 7
```
#### test_04:

```js
countSubstringExactlyKDistinct("aabacbebebe", 3); // -> 12
```

#### test_05:

```js
countSubstringExactlyKDistinct("serenenethers", 4); // -> 17
```
