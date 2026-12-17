function Car(color, model, brand, engineVolume, capacity, maxSpeed, speed = 0) {
  this.color = color;
  this.model = model;
  this.brand = brand;
  this.engineVolume = engineVolume;
  this.capacity = capacity;
  this.maxSpeed = maxSpeed;
  this.speed = speed;

  this.accelerate = function (kmh) {
    this.speed += kmh;
    if (this.speed > this.maxSpeed) {
      this.speed = this.maxSpeed;
    }
  };

  this.deaccelerate = function (kmh) {
    this.speed -= kmh;
    if (this.speed < 0) {
      this.speed = 0;
    }
  };

  this.stop = function () {
    this.speed = 0;
  };
}

const car1 = new Car("чорний", "Model 3", "Tesla", 0, 5, 225, 50);
const car2 = new Car("білий", "Civic", "Honda", 1.5, 5, 200);
const car3 = new Car("червоний", "MX-5", "Mazda", 2.0, 2, 219, 80);

car1.accelerate(45);
car2.accelerate(120);
car3.deaccelerate(30);

console.log(car1);
console.log(car2);
console.log(car3);