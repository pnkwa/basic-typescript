"use strict";
var numberic = function (str) {
    if (typeof str === "number") {
        return str.toString();
    }
    return str;
};
var fn1 = function (temp) {
    if (typeof temp === "string") {
        return temp;
    }
    else if (Array.isArray(temp)) {
        return temp;
    }
    else if (typeof temp === "boolean") {
        throw new Error("error");
    }
};
var isCat = function (obj) {
    return obj !== null && typeof obj === 'object' && "catName" in obj;
};
// const check = (pet: Catt | Dog) => {
//   if ("catName" in pet) {
//     return "It is a cat";
//   }
//   return "It is a dog";
// };
var myDogg = {
    dogName: "bobo",
    color: "black",
    isOwner: false
};
var myCatt = {
    catName: "somsom",
    color: "orange",
    isOwner: true
};
if (isCat(myCatt)) {
    console.log('It is a cat');
}
else {
    console.log('unknown object');
}
// console.log(check(myCatt));
// console.log(check(myDogg));
var fn2 = function (n) {
    if (n instanceof Date) {
        return n.getDate();
    }
    return n;
};
console.log("🚀 ~ fn2 ~ fn2:", fn2(new Date()));
