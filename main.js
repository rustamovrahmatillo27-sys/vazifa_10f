const products = [
  { id: 1, name: "Simsiz quloqchin", price: 45, category: "Elektronika" },
  { id: 2, name: "Mexanik klaviatura", price: 85, category: "Elektronika" },
  { id: 3, name: "Smart soat", price: 120, category: "Elektronika" },
  { id: 4, name: "Qahva qaynatgich", price: 65, category: "Maishiy texnika" },
  { id: 5, name: "Aerogril", price: 110, category: "Maishiy texnika" },
  { id: 6, name: "Paxta futbolka", price: 18, category: "Kiyim-kechak" },
  { id: 7, name: "Jinsi shim", price: 42, category: "Kiyim-kechak" },
  { id: 8, name: "Yugurish krossovkasi", price: 75, category: "Poyabzal" },
  {
    id: 9,
    name: "Suv o'tkazmaydigan ryukzak",
    price: 38,
    category: "Aksessuarlar",
  },
  { id: 10, name: "Termos krujka", price: 22, category: "Aksessuarlar" },
];

// --------------------------------------------------------------------------------------------------

// vazifa-1

// function toArr(nums){
//     let newNums = [];
//     for(let i of nums){
//         if (!newNums.includes(i))
//         newNums.push(i)
//     }
//     return newNums;
// }

// let nums = [1, 2, 3, 2, 3, 4, 5, 6, 7, 7, 9, 0];

// console.log((toArr(nums)));

// // ------------------------------------------------------------------------------

// vazifa-2

// function yigindi(nums) {
//     let sum = 0;
//     for (let i of nums) {
//         sum += i;
//     }
//     return sum;
// }

// console.log(yigindi([1, 2, 3, 4]));
// console.log(yigindi([]));

// // ------------------------------------------------------------------------------

// // vazifa-3

// function engKatta(nums) {
//     let max = nums[0];
//     for (let i of nums) {
//         if (i > max) {
//             max = i;
//         }
//     }
//     return max;
// }

// console.log(engKatta([3, 9, 2, 7]));
// console.log(engKatta([-5, -2, -9]));

// // ------------------------------------------------------------------------------

// // vazifa-4

// function indeks(arr, item) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === item) {
//             return i;
//         }
//     }
//     return -1;
// }

// console.log(indeks([10, 20, 30], 20));
// console.log(indeks([10, 20, 30], 99));

// // ------------------------------------------------------------------------------

// // vazifa-5

// function teskari(string) {
//     let newStr = "";
//     for (let i of string) {
//         newStr = i + newStr;
//     }
//     return newStr;
// }

// console.log(teskari("salom"));

// // ------------------------------------------------------------------------------

// // vazifa-6

// function engQimmat(products) {
//     let best = products[0];
//     for (let i of products) {
//         if (i.price > best.price) {
//             best = i;
//         }
//     }
//     return best;
// }

// console.log(engQimmat(products));

// // -----------------------------------------------------------------------------

// // vazifa-7

// function qoshish(products, name, price, category) {
//     let maxId = 0;
//     let newProducts = [];
//     for (let i of products) {
//         if (i.id > maxId) {
//             maxId = i.id;
//         }
//         newProducts.push(i);
//     }
//     let newItem = {
//         id: maxId + 1,
//         name: name,
//         price: price,
//         category: category
//     };
//     newProducts.push(newItem);
//     return newProducts;
// }

// console.log(qoshish(products, "Planshet", 300, "Elektronika"));

// // ------------------------------------------------------------------------------

// // vazifa-8

// function ochirish(products, id) {
//     let newProducts = [];
//     for (let i of products) {
//         if (i.id !== id) {
//             newProducts.push(i);
//         }
//     }
//     return newProducts;
// }

// console.log(ochirish(products, 3));

// // ------------------------------------------------------------------------------

// // vazifa-9

// function chegirma(products, discountPercent) {
//     let newProducts = [];
//     for (let i of products) {
//         let newItem = {
//             id: i.id,
//             name: i.name,
//             price: i.price - (i.price * discountPercent) / 100,
//             category: i.category
//         };
//         newProducts.push(newItem);
//     }
//     return newProducts;
// }

// console.log(chegirma(products, 15));

// // ------------------------------------------------------------------------------

// // vazifa-10

// function kategoriya(products, category) {
//     let result = [];
//     for (let i of products) {
//         if (i.category.toLowerCase() === category.toLowerCase()) {
//             result.push(i);
//         }
//     }
//     return result;
// }

// console.log(kategoriya(products, "elektronika"));

// // ------------------------------------------------------------------------------

// // vazifa-11

// function narxOraligi(products, minPrice, maxPrice) {
//     let result = [];
//     for (let i of products) {
//         if (i.price >= minPrice && i.price <= maxPrice) {
//             result.push(i);
//         }
//     }
//     return result;
// }

// console.log(narxOraligi(products, 40, 90));

// -----------------------------------------------------------------------------------

// vazifa-12

// function savat(products, ids) {
//     let total = 0;
//     for (let i of products) {
//         if (ids.includes(i.id)) {
//             total += i.price;
//         }
//     }

//     return total;
// }

// console.log(savat(products, [1, 3, 10]));

// -----------------------------------------------------------------------------------------

// vazifa-13

// function saralash(products, order) {
//     let copy = products.slice();
//     if (order === "asc") {
//         copy.sort(function (a, b) {
//             return a.price - b.price;
//         });
//     } else {
//         copy.sort(function (a, b) {
//             return b.price - a.price;
//         });
//     }
//     return copy;
// }

// console.log(saralash(products, "asc"));
// console.log(saralash(products, "desc"));

// ------------------------------------------------------------------------------------------

// vazifa-14

// function guruhlash(products) {
//     let result = {};
//     for (let i of products) {
//         if (!result[i.category]) {
//             result[i.category] = [];
//         }
//         result[i.category].push(i);
//     }
//     return result;
// }

// console.log(guruhlash(products));

// ------------------------------------------------------------------------------

// vazifa-15

// function sanash(products) {
//     let result = {};
//     for (let i of products) {
//         if (!result[i.category]) {
//             result[i.category] = 0;
//         }
//         result[i.category] += 1;
//     }
//     return result;
// }

// console.log(sanash(products));

// ------------------------------------------------------------------------------

// vazifa-16

// function juftToq(nums) {
//     let result = { even: [], odd: [] };
//     for (let i of nums) {
//         if (i % 2 === 0) {
//             result.even.push(i);
//         } else {
//             result.odd.push(i);
//         }
//     }
//     return result;
// }

// console.log(juftToq([1, 2, 3, 4, 5, 6]));

// ------------------------------------------------------------------------------

// vazifa-17

// function ikkinchiKatta(nums) {
//     let max = -Infinity;
//     let second = -Infinity;
//     for (let i of nums) {
//         if (i > max) {
//             second = max;
//             max = i;
//         } else if (i < max && i > second) {
//             second = i;
//         }
//     }
//     return second;
// }

// console.log(ikkinchiKatta([3, 9, 2, 9, 7]));
// console.log(ikkinchiKatta([-5, -2, -9]));

// ------------------------------------------------------------------------------

// vazifa-18

// function tekislash(arr) {
//     let result = [];
//     for (let i of arr) {
//         if (Array.isArray(i)) {
//             let inner = tekislash(i);
//             for (let j of inner) {
//                 result.push(j);
//             }
//         } else {
//             result.push(i);
//         }
//     }
//     return result;
// }

// console.log(tekislash([1, [2, 3], [4, [5]]]));

// ------------------------------------------------------------------------------

// vazifa-19

// function kopTakror(arr) {
//     let bestItem;
//     let bestCount = 0;
//     for (let i of arr){
//         let count = 0;
//     for (let j of arr){
//         if (i === j){
//             count++;
//         }
//     }

//     if (count > bestCount) {
//         bestCount = count;
//         bestItem = i
//     }
//     }

//     return { item: bestItem, count: bestCount };
// }

// console.log(kopTakror([1, 3, 2, 3, 3, 2]));

// -------------------------------------------------------------------------------------

// vazifa-20

function qidiruv(products, keyword) {
  let found = [];
  let total = 0;
  for (let i of products) {
    for (let i of products) {
      if (i.name.toLowerCase().includes(keyword.toLowerCase())) {
        found.push(i);
        total += i.price;
      }
    }
    if (found.length === 0) {
      return null;
    }
    return { products: found, average: total / found.length };
  }
}


console.log(qidiruv(products, "smart"));
console.log(qidiruv(products, "quloq"));
console.log(qidiruv(products, "xyz"));