const numberic = (str: string | number): string => {
  if (typeof str === "number") {
    return str.toString();
  }
  return str;
};

const fn1 = (temp: string | Array<string> | boolean) => {
  if (typeof temp === "string") {
    return temp;
  } else if (Array.isArray(temp)) {
    return temp;
  } else if (typeof temp === "boolean") {
    throw new Error("error");
  }
};
// console.log("🚀 ~ fn1 ~ fn1:", fn1("hello"));
// console.log("🚀 ~ fn1 ~ fn1:", fn1(["a", "b", "c"]));
// console.log("🚀 ~ fn1 ~ fn1:", fn1(true));

interface Catt {
  catName: string;
  color: string;
  isOwner: boolean;
}

interface Dog {
  dogName: string;
  color: string;
  isOwner: boolean;
}

const isCat = (obj: unknown) : obj is Catt => {
    return obj !== null && typeof obj === 'object' && "catName" in obj
}

// const check = (pet: Catt | Dog) => {
//   if ("catName" in pet) {
//     return "It is a cat";
//   }
//   return "It is a dog";
// };

const isDog = (obj: unknown) : obj is Dog => {
    return (obj as Dog).dogName !== undefined
  }

const myDogg: Dog = {
  dogName: "bobo",
  color: "black",
  isOwner: false,
};

// (myDogg as string).

const myCatt: Catt = {
  catName: "somsom",
  color: "orange",
  isOwner: true,
};

if(isCat(myCatt)) {
    console.log('It is a cat');
} else {
    console.log('unknown object');
    
}

// console.log(check(myCatt));
// console.log(check(myDogg));

const fn2 = (n: string | Date) {
    if(n instanceof Date) {
        return n.getDate()
    }
    return n
}
console.log("🚀 ~ fn2 ~ fn2:", fn2(new Date()))

