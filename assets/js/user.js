function createUser({ firstName, lastName, email, password, phone, address }) {
  return {
    firstName,
    lastName,
    email,
    password,
    phone,
    address,
  };
}

const user1 = createUser({
  firstName: "test",
  lastName: "test2",
  email: "test@example.com",
  password: "1234",
  phone: "+380000000001",
  address: {
    city: "Київ",
    street: "Хрещатик",
    house: "10",
    apartment: "5",
  },
});

const user2 = createUser({
  firstName: "Test",
  lastName: "Test2",
  email: "test.test@example.com",
  password: "qwerty",
  phone: "+38000000000",
  address: "м. Київ, вул. Крещатик, буд. 10, кв. 5",
});

console.log(user1);
console.log(user2);