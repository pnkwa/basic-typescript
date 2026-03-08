# Basic TypeScript

A collection of simple examples and exercises for learning **TypeScript fundamentals**.

This repository demonstrates core TypeScript concepts such as types, interfaces, functions, and object-oriented patterns.
It is intended as a practice project to strengthen understanding of typed JavaScript development.

---

## Overview

TypeScript is a strongly typed superset of JavaScript that compiles to plain JavaScript and helps developers catch errors during development through static type checking.

This repository contains basic examples that illustrate how TypeScript improves code readability, safety, and maintainability compared to plain JavaScript.

---

## Topics Covered

* Basic types (string, number, boolean)
* Arrays and tuples
* Type annotations
* Interfaces
* Functions and return types
* Object typing
* Classes and inheritance
* Type inference

---

## Project Structure

```
basic-typescript
│
├── src
│   ├── types.ts
│   ├── functions.ts
│   ├── interfaces.ts
│   └── classes.ts
│
└── README.md
```

Each file demonstrates a specific concept in TypeScript.

---

## Getting Started

Clone the repository:

```
git clone https://github.com/pnkwa/basic-typescript.git
cd basic-typescript
```

Install dependencies:

```
pnpm install
```

Compile TypeScript:

```
pnpm tsc
```

---

## Example

```ts
function add(a: number, b: number): number {
  return a + b
}

console.log(add(2, 3))
```

---

## Learning Goals

This project helps practice:

* Writing strongly typed JavaScript
* Understanding TypeScript syntax
* Improving code reliability with static typing
* Preparing for large-scale JavaScript applications

---

## Author

Created by **pnkwa**

---

## License

MIT
