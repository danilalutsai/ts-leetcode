// function getProductTrait(product: Product, trait: keyof Product) {
//   return `${trait}: ${product[trait]}`;
// }

console.log(getTrait({ foo: 'bar' }, 'foo')); // foo: bar

function getTrait<T>(object: T, trait: keyof T): string {

  if (typeof trait !== 'string') {
    throw new Error('trait must be a string');
  }

  return `${trait}: ${object[trait]}`;
}

