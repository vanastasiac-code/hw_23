// // Завдання 1. Виклик функції з правильним this
// const hero = {
//   name: 'Link',
// };

// function sayName() {
//   console.log('Hero:', this.name);
// }

// sayName.call(hero);

// // Завдання 2. Call із передаванням аргументів
// const player = {
//   nickname: 'Shadow',
// };

// function introduce(level, rank) {
//   console.log(`${this.nickname} — level ${level}, rank ${rank}`);
// }

// introduce.call(player, 27, 'Gold');

// // Завдання 3. Apply із масивом аргументів
// const calc = {
//   name: 'calc1',
// };

// function sum(a, b, c) {
//   console.log(`${this.name} result =`, a + b + c);
// }

// const nums = [4, 2, 10];

// sum.apply(calc, nums);

// // Завдання 4. Bind для збереження контексту this
// const robot = {
//   id: 'RX-77',
//   start() {
//     console.log('Robot', this.id, 'started');
//   },
// };

// const startFn = robot.start;
// const correctStart = startFn.bind(robot);
// correctStart();

// // Завдання 5. Зміна контексту виклику функції
// const shop = {
//   title: 'GigaShop',
//   price: 100,
//   showPrice() {
//     console.log(this.title + ' price:', this.price);
//   },
// };

// function applyDiscount(percent) {
//   this.price = this.price - this.price * (percent / 100);
// }

// const discountFn = applyDiscount;
// discountFn.call(shop, 20);
// shop.showPrice();

// Завдання 1. Створення класу Vehicle

class Vehicle {
  #maxSpeed;
  static vehicleTypes = {};

  constructor({ brand, model, year, speed = 0, maxSpeed, type }) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.speed = speed;
    this.#maxSpeed = maxSpeed;
    this.type = type;

    Vehicle.vehicleTypes[type] = (Vehicle.vehicleTypes[type] || 0) + 1;
  }

  accelerate(value) {
    const newSpeed = this.speed + value;
    if (newSpeed > this.#maxSpeed) {
      console.warn('This speed is higher than the permitted limit.');
      return this.speed;
    } else {
      console.log(newSpeed);
      return (this.speed = newSpeed);
    }
  }

  brake(value) {
    const newSpeed = this.speed - value;
    if (newSpeed < 0) {
      console.log('Wrong speed');
    } else {
      console.log(newSpeed);
      return (this.speed = newSpeed);
    }
  }

  showInfo() {
    return `Brand: ${this.brand}, Model: ${this.model}, Year: ${this.year}, Speed: ${this.speed}`;
  }

  static getVehicleCount(type) {
    return this.vehicleTypes[type] || 0;
  }

  get vehicleAge() {
    return new Date().getFullYear() - this.year;
  }

  set productionYear(year) {
    if (Number.isFinite(year) && year <= new Date().getFullYear()) {
      this.year = year;
    } else {
      console.warn('It`s not a rigt year');
    }
  }
}

const vehicle1 = new Vehicle({
  brand: 'Trek',
  model: 'Trek Marlin 6',
  year: 2024,
  maxSpeed: 45,
  type: 'bike',
});
const vehicle2 = new Vehicle({
  brand: 'Giant',
  model: 'Giant Escape 3',
  year: 2023,
  maxSpeed: 50,
  type: 'bike',
});
const vehicle3 = new Vehicle({
  brand: 'Toyota',
  model: 'Camry',
  year: 2020,
  maxSpeed: 200,
  type: 'car',
});

console.log(vehicle1);
console.log(vehicle2);
vehicle1.accelerate(30);
vehicle2.accelerate(45);
vehicle1.accelerate(50);
vehicle2.accelerate(75);
vehicle1.brake(20);
vehicle1.brake(40);
vehicle2.brake(5);
vehicle2.brake(50);
console.log(vehicle1.showInfo());
console.log(vehicle2.showInfo());
console.log(vehicle1.maxSpeed);
console.log(vehicle2.maxSpeed);
console.log(Vehicle.getVehicleCount('bike'));
console.log(Vehicle.getVehicleCount('car'));
console.log(Vehicle.getVehicleCount('bus'));
console.log(vehicle1.vehicleAge);
console.log(vehicle2.vehicleAge);
console.log(vehicle3.vehicleAge);
vehicle1.productionYear = 2019;
console.log(vehicle1.year);
vehicle2.productionYear = 2027;
console.log(vehicle2.year);
vehicle3.productionYear = 'yer';
console.log(vehicle3.year);
