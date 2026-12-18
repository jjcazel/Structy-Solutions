## count substring at most k distinct

Write a function that takes in a string and a number k. The function should return the number of substrings that consist
of at most k distinct characters.

#### test_00:

```js
countSubstringAtMostKDistinct("gattc", 3); // -> 14
// there are 14 substrings that consist of at most 3 distinct chars:
//   gatt
//   attc
//   gat
//   att
//   ttc
//   ga
//   at
//   tt
//   tc
//   g
//   a
//   t
//   t
//   c
```

#### test_01:

```js
countSubstringAtMostKDistinct("gattc", 2); // -> 11
```

#### test_02:

```js
countSubstringAtMostKDistinct("abacd", 3); // -> 13
```

#### test_03:

```js
countSubstringAtMostKDistinct("abacd", 2); // -> 10
```

#### test_04:

```js
countSubstringAtMostKDistinct("racetracks", 4); // -> 34
```

#### test_05:

```js
countSubstringAtMostKDistinct("racetracks", 3); // -> 27
```

#### test_06:

```js
countSubstringAtMostKDistinct("racetracks", 2); // -> 19
```

#### test_07:

```js
countSubstringAtMostKDistinct("ab", 1); // -> 2
```

#### test_08:

```js
countSubstringAtMostKDistinct("ab", 2); // -> 3
```
