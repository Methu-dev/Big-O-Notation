//  What is Big O Notation?

// Big O Notation হলো একটা mathematical concept,

// | Big O          | Name              | Example Code                | Meaning                             |
// | -------------- | ----------------- | --------------------------- | ----------------------------------- |
// | **O(1)**       | Constant Time     | `arr[0];`                   | ইনপুট যত বড়ই হোক, সময় একই থাকে      |
// | **O(n)**       | Linear Time       | `for(let i=0; i<n; i++)`    | ইনপুট যত বাড়ে, সময় তত বাড়ে          |
// | **O(n²)**      | Quadratic Time    | Nested loop                 | input বড় হলে সময় খুব দ্রুত বাড়ে     |
// | **O(log n)**   | Logarithmic Time  | Binary Search               | বড় ইনপুটে দ্রুত কমে যায় comparisons |
// | **O(n log n)** | Linearithmic Time | Merge Sort / Quick Sort     | Efficient sorting algorithms        |
// | **O(2ⁿ)**      | Exponential Time  | Recursive problems          | খুব ধীরে চলে, বড় ইনপুটে অপ্রয়োজনীয়  |
// | **O(n!)**      | Factorial Time    | Travelling Salesman problem | একদম heavy algorithm (brute force)  |

// 1️ O(1) – Constant Time
function getFirstItem(arr) {
  return arr[0];
}

// 2️ O(n) – Linear Time
function sum(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}


// 3️ O(n²) – Quadratic Time
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    console.log(i, j);
  }
}

// 4️ O(log n) – Logarithmic Time
function binarySearch(arr, target) {
  let left = 0,
    right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
