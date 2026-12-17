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
    while (!role) {
      const rawRole = prompt(`Учасник ${i} з ${membersCount}: введіть роль:`);
      if (rawRole === null) {
        alert("Роль не може бути порожньою");
        continue;
      }
      role = rawRole.trim();
    }

    let name = "";
    while (!name) {
      const rawName = prompt(`Учасник ${i}(${role}): введіть ім'я:`);
      if (rawName === null) {
        alert("Ім'я не може бути порожнім");
        continue;
      }
      name = rawName.trim();
    }

    family[role] = name;
  }

  return family;
}

const family = createFamily();
console.log(family);