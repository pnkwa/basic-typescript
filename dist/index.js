"use strict";
var num = 0;
var msg = "";
var boo = true;
var arr = [];
var arr1 = [];
var arr3 = [];
var arr2 = [[]];
var arr4 = ["", ""];
var MALE = "male";
var FEMALE = "female";
var myCat = {
    name: "somsom",
    color: "orange",
    age: 2,
    gender: "male",
    w: 3,
    func: function (name) {
        return name;
    }
};
var fn = function (name) {
    return name;
};
var Gender;
(function (Gender) {
    Gender[Gender["MALE"] = 0] = "MALE";
    Gender[Gender["FEMALE"] = 1] = "FEMALE";
})(Gender || (Gender = {}));
