"use strict";
var catObj = {
    catName: "somsom",
    color: "orange",
    isOwner: true,
    material: ""
};
var func1 = function (value) {
    return value;
};
var isArrayString = function (a) {
    return (a !== null &&
        Array.isArray(a) &&
        a.every(function (v) {
            return typeof v === "string";
        }));
};
var fn5 = function (temp) {
    if (typeof temp === "string") {
        return temp;
    }
    else if (isArrayString(temp)) {
        return temp.reduce(function (prev, curr) {
            prev += curr;
            return prev;
        }, "");
    }
    else if (typeof temp === "boolean") {
        throw new Error("error");
    }
};
console.log("🚀 ~ fn1 ~ fn1:", fn5(["a", "b", "c"]));
