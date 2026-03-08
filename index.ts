const num: number = 0;
const msg: string = "";
const boo: boolean = true;
const arr: string[] = [];
const arr1: Array<string> = [];
const arr3: Array<Array<string>> = [];
const arr2: string[][] = [[]];
const arr4: [string, string] = ["", ""];

interface Cat extends Cat1 {
  name?: string;
  color: string;
  age: number;
  gender: string;
}
const MALE = "male";
const FEMALE = "female";
type Cat1 = {
  name: string;
  color: string;
  age: number;
  gender: typeof MALE | typeof FEMALE;
  w: number;
  func: (name: string) => string;
};

type MyCat = Cat & Cat1;

const myCat: MyCat = {
  name: "somsom",
  color: "orange",
  age: 2,
  gender: "male",
  w: 3,
  func: (name: string): string => {
    return name;
  },
};

const fn = (name: string): string => {
  return name;
};

enum Gender {
  MALE,
  FEMALE,
}

type getKey = keyof typeof myCat;
