function greetUser(user) {
  if (!user || typeof user !== "object") {
    console.error("Передано некоректний об'єкт користувача");
    return;
  }

  const firstName = user.firstName ?? "";
  const lastName = user.lastName ?? "";
  console.log(`Доброго дня, ${firstName} ${lastName}`.trim());
}

// перевірка
const testUser = {
  firstName: "Test1",
  lastName: "Test2",
};

greetUser(testUser);