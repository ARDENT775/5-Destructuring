// Задание 1
// 1
const user = {
  id: 1,
  name: 'Айнура',
  age: 22,
  city: 'Бишкек',
  skills: ['JavaScript', 'HTML', 'CSS'],
};

const {
  name: username,
  age,
  city,
  skills,
  isAdmin = false,
} = user;

console.log(username);
console.log(age);
console.log(city);
console.log(skills);
console.log(isAdmin);
// 2
const { name, ...restUser } = user;
console.log(name);
console.log(restUser);
// 3
const numbers = [10, 20, 30, 40, 50];
const [first, second, ...others] = numbers;
console.log(first);
console.log(second);
console.log(others);

// Задание 2
// A
function sumAll(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}
console.log(sumAll(1, 2, 3));
console.log(sumAll(5, 10, 15, 20));

// B
const a = [1, 2, 3];
const b = [4, 5];
const c = [6, 7, 8];

const allNumbers = [...a, ...b, ...c];
console.log(allNumbers);

// C
function printUser({ name, age, city }) {
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
}

const person = {
  name: 'Timur', 
  age: '25',
  city: 'Bishkek',
};

printUser(person);

// D
function updateProduct(product, changes) {
  return {
    ...product,
    ...changes,
  };
}

const product = {
  id: 1,
  title: 'iPhone',
  price: 500,
  currency: 'USD',
};

const changes = {
  price: 450,
  currency: 'EUR',
};

const updated = updateProduct(product, changes);
console.log(updated);