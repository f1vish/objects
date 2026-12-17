function createCar({ color, model, brand, engineVolume, capacity, speed = 0, maxSpeed }) {
  return {
    color,
    model,
    brand,
    engineVolume,
    capacity,
    speed,
    maxSpeed,

    accelerate(delta) {
      if (typeof delta !== "number" || Number.isNaN(delta) || delta < 0) {
        console.warn("Вкажіть коректне невід'ємне число для прискорення");
        return this.speed;
      }

      const nextSpeed = this.speed + delta;
      this.speed = nextSpeed > this.maxSpeed ? this.maxSpeed : nextSpeed;
      return this.speed;
    },

    deaccelerate(delta) {
      if (typeof delta !== "number" || Number.isNaN(delta) || delta < 0) {
        console.warn("Вкажіть коректне невід'ємне число для гальмування");
        return this.speed;
      }

      const nextSpeed = this.speed - delta;
      this.speed = nextSpeed < 0 ? 0 : nextSpeed;
      return this.speed;
    },

    stop() {
      this.speed = 0;
      return this.speed;
    },
  };
}


// перевірка
const car = createCar({
  color: "синій",
  model: "Octavia",
  brand: "Skoda",
  engineVolume: 1.8,
  capacity: 5,
  speed: 40,
  maxSpeed: 210,
});

console.log('car.speed :>> ', car.speed);
car.accelerate(90);
console.log('car.speed :>> ', car.speed);
car.accelerate(200);
console.log('car.speed :>> ', car.speed);
car.deaccelerate(65);
console.log('car.speed :>> ', car.speed);
car.deaccelerate(500);
console.log('car.speed :>> ', car.speed);
car.accelerate(120);
console.log('car.speed :>> ', car.speed);
car.stop();
console.log('car.speed :>> ', car.speed);