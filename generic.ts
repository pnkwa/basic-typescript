interface Cattt<T = string, N, R> {
  catName: string;
  color: string;
  isOwner: boolean;
  material: T;
}

const catObj: Cattt<number, number, number> = {
  catName: "somsom",
  color: "orange",
  isOwner: true,
  material: "",
};

const func1 = <N>(value: N) => {
  return value;
};

const isArrayString = (a: unknown): a is string[] => {
  return (
    a !== null &&
    Array.isArray(a) &&
    a.every((v) => {
      return typeof v === "string";
    })
  );
};

const fn5 = <S>(temp: string | Array<S> | boolean) => {
  if (typeof temp === "string") {
    return temp;
  } else if (isArrayString(temp)) {
    return temp.reduce((prev, curr) => {
      prev += curr;
      return prev;
    }, "");
  } else if (typeof temp === "boolean") {
    throw new Error("error");
  }
};

console.log("🚀 ~ fn1 ~ fn1:", fn5(["a", "b", "c"]));
