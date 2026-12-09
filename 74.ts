type OnlyString<T> = T extends string ? T : string;

const str: OnlyString<'number'> = 'number';
console.log(typeof str);

const boolean = true;
const anotherNumber = 100;

type X = Stringify<'123'>;

type Stringify<T> = T extends string
  ? T
  : T extends number
    ? `${T}`
    : string;

const animals = new Set(['cat', 'dog'] as const);
console.log(animals);

const arrStrings: readonly [number, string] = [123, 'abc'];
const arrStringsAndNumbers: ReadonlyArray<string | number> = [456, 'def', 789];
