function printObjectProperties(obj) {
  if (!obj || typeof obj !== "object") {
    console.error("Очікується об'єкт.");
    return;
  }

  for (const key in obj) {
    console.log(key, ":", obj[key]);
  }
}

const product = {
  title: "Laptop",
  brand: "HP",
  price: 30000,
  inStock: true,
};

printObjectProperties(product);