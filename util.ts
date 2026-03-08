interface Catt {
  catName: string;
  color: string;
  isOwner: boolean;
}

type CatPartial = Partial<Catt>;

type CatRequired = Required<CatPartial>;

type CatName = "somsom" | "late";

interface CatInfo {
  age: number;
  weight: number;
}

const cats: Record<string, CatInfo> = {
  somsom: {
    age: 1,
    weight: 5,
  },
  late: {
    age: 4,
    weight: 4.5,
  },
};
