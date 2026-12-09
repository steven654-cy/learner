// Cart tests for Dynamic Kicks Storefront
function addToCart(cart, item) { return [...cart, item]; }
function cartTotal(cart) { return cart.reduce((sum, i) => sum + i.price, 0); }

test('adds item to cart', () => {
  const cart = addToCart([], { name: 'Nike Air', price: 50000 });
  expect(cart.length).toBe(1);
});

test('calculates total correctly', () => {
  const cart = [{ price: 50000 }, { price: 30000 }];
  expect(cartTotal(cart)).toBe(80000);
});
