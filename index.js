// // Завдання 1. Виклик функції з правильним this
const hero = {
  name: 'Link',
};

function sayName() {
  console.log('Hero:', this.name);
}

sayName.call(hero);

// Завдання 2. Call із передаванням аргументів
const player = {
  nickname: 'Shadow',
};

function introduce(level, rank) {
  console.log(`${this.nickname} — level ${level}, rank ${rank}`);
}

introduce.call(player, 27, 'Gold');

// Завдання 3. Apply із масивом аргументів
const calc = {
  name: 'calc1',
};

function sum(a, b, c) {
  console.log(`${this.name} result =`, a + b + c);
}

const nums = [4, 2, 10];

sum.apply(calc, nums);

// Завдання 4. Bind для збереження контексту this
const robot = {
  id: 'RX-77',
  start() {
    console.log('Robot', this.id, 'started');
  },
};

const startFn = robot.start;
const correctStart = startFn.bind(robot);
correctStart();

// Завдання 5. Зміна контексту виклику функції
const shop = {
  title: 'GigaShop',
  price: 100,
  showPrice() {
    console.log(this.title + ' price:', this.price);
  },
};

function applyDiscount(percent) {
  this.price = this.price - this.price * (percent / 100);
}

const discountFn = applyDiscount;
discountFn.call(shop, 20);
shop.showPrice();

// Classes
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

// Завдання 5. Наслідування: клас Car
class Car extends Vehicle {
  constructor({
    brand,
    model,
    year,
    speed,
    maxSpeed,
    type,
    fuelType,
    numberOfDoors,
  }) {
    super({ brand, model, year, speed, maxSpeed, type });
    this.fuelType = fuelType;
    this.numberOfDoors = numberOfDoors;
  }

  showInfo() {
    return `${super.showInfo()}, Fuel type: ${this.fuelType}, Numbers of doors: ${this.numberOfDoors}`;
  }

  honk() {
    console.log(`${this.brand} ${this.model} makes a signal 'Beep! Beep!'`);
  }
}

const car1 = new Car({
  brand: 'Toyota',
  model: 'Corolla',
  year: 2024,
  maxSpeed: 180,
  type: 'car',
  fuelType: 'gasoline',
  numberOfDoors: 4,
});
const car2 = new Car({
  brand: 'Porsche 911',
  model: 'Carrera',
  year: 2025,
  maxSpeed: 295,
  type: 'car',
  fuelType: 'gasoline',
  numberOfDoors: 2,
});

console.log(car1);
console.log(car2);
console.log(car1.showInfo());
console.log(car2.showInfo());
car1.honk();
car2.honk();

// Завдання 6. Наслідування: клас ElectricCar
class ElectricCar extends Car {
  constructor({
    brand,
    model,
    year,
    speed,
    maxSpeed,
    type,
    fuelType,
    numberOfDoors,
    batteryCapacity,
    batteryLevel,
  }) {
    super({
      brand,
      model,
      year,
      speed,
      maxSpeed,
      type,
      fuelType,
      numberOfDoors,
    });

    this.batteryCapacity = batteryCapacity;
    this.batteryLevel = batteryLevel;
  }

  chargeBattery(value) {
    const numberLevel = parseInt(this.batteryLevel);
    const newLevel = numberLevel + value;

    if (newLevel <= 100) {
      this.batteryLevel = newLevel;
      console.log(`${newLevel}%`);
    } else {
      console.warn('It`s unreal charge level');
      this.batteryLevel = this.batteryLevel;
    }
  }

  showInfo() {
    return `${super.showInfo()}, Battery level: ${this.batteryLevel}%`;
  }
}

const electricCar1 = new ElectricCar({
  brand: 'Tesla',
  model: 'Model 3',
  year: 2025,
  maxSpeed: 201,
  type: 'electro car',
  fuelType: 'electric',
  numberOfDoors: 4,
  batteryCapacity: '64 kWh',
  batteryLevel: '78',
});

const electricCar2 = new ElectricCar({
  brand: 'Porsche 911',
  model: 'Taycan',
  year: 2026,
  maxSpeed: 230,
  type: 'electro car',
  fuelType: 'electric',
  numberOfDoors: 4,
  batteryCapacity: '89 kWh',
  batteryLevel: '64',
});

console.log(electricCar1);
console.log(electricCar2);
electricCar1.chargeBattery(20);
electricCar2.chargeBattery(50);
console.log(electricCar1.showInfo());
console.log(electricCar2.showInfo());
electricCar1.honk();
electricCar2.honk();
electricCar1.accelerate(50);
electricCar2.accelerate(75);
electricCar1.brake(20);
electricCar2.brake(80);
console.log(electricCar1.vehicleAge);
console.log(electricCar2.vehicleAge);
electricCar1.productionYear = 2020;
console.log(electricCar1.year);
electricCar2.productionYear = 2030;
console.log(electricCar2.year);

// Завдання 7. Перевизначення методів
class Motorcycle extends Vehicle {
  constructor({ brand, model, year, speed, maxSpeed, type, hasSidecar }) {
    super({ brand, model, year, speed, maxSpeed, type });
    this.hasSidecar = hasSidecar;
  }

  accelerate(value) {
    console.log('Motorcycle is accelerating!');
    super.accelerate(value);
  }

  wheelie() {
    console.log(`${this.brand} ${this.model} is performing a wheelie!`);
  }

  showInfo(){
    return `${super.showInfo()}, Sidecar: ${this.hasSidecar ? 'Yes' : 'No'}`;
  }
}

const motorcycle1 = new Motorcycle({
  brand: 'Yamaha',
  model: 'YZF-P7',
  year: 2025,
  maxSpeed: 230,
  type: 'motorcycle',
  hasSidecar: false,
});
const motorcycle2 = new Motorcycle({
  brand: 'Ural',
  model: 'Gear Up',
  year: 2025,
  maxSpeed: 113,
  type: 'motorcycle',
  hasSidecar: true,
});

console.log(motorcycle1);
console.log(motorcycle2);
motorcycle1.accelerate(50);
motorcycle2.accelerate(120);
motorcycle2.accelerate(60);
motorcycle1.wheelie();
motorcycle2.wheelie();
console.log(motorcycle1.showInfo());
console.log(motorcycle2.showInfo());
motorcycle1.brake(20);
motorcycle2.brake(80);
console.log(motorcycle1.vehicleAge);
console.log(motorcycle2.vehicleAge);
motorcycle1.productionYear = 2024;
console.log(motorcycle1.year);
motorcycle2.productionYear = 2035;
console.log(motorcycle2.year);
console.log(Motorcycle.getVehicleCount('bike'));
console.log(Motorcycle.getVehicleCount('car'));
console.log(Motorcycle.getVehicleCount('motorcycle'));