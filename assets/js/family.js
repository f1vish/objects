function promptNonEmpty(message, errorMessage) {
  let value = "";
  while (!value) {
    const rawValue = prompt(message);
    if (rawValue === null || rawValue.trim() === "") {
      alert(errorMessage);
      continue;
    }
    value = rawValue.trim();
  }
  return value;
}

function createFamily() {
  let membersCount = 0;

  while (true) {
    const rawCount = prompt("Введіть кількість членів родини(мінімум 2):");
    if (rawCount === null) {
      console.log("Введення скасовано");
      return {};
    }

    const parsed = Number(rawCount.trim());
    if (Number.isInteger(parsed) && parsed >= 2) {
      membersCount = parsed;
      break;
    }

    alert("Введіть ціле число яке не менше 2");
  }

  const family = {};

  for (let i = 1; i <= membersCount; i += 1) {
    let role = "";
    while (true) {
      role = promptNonEmpty(
        `Учасник ${i} з ${membersCount}: введіть роль:`,
        "Роль не може бути порожньою"
      );

      if (Object.hasOwn(family, role)) {
        alert(`Роль "${role}" вже існує. Введіть іншу роль.`);
        continue;
      }

      break;
    }

    const name = promptNonEmpty(
      `Учасник ${i}(${role}): введіть ім'я:`,
      "Ім'я не може бути порожнім"
    );

    family[role] = name;
  }

  return family;
}

const family = createFamily();
console.log(family);
