function processInput(input: string | number | boolean): void {
  if (typeof input === "string") {
    console.log(`Рядок (довжина ${input.length}): ${input.toUpperCase()}`);
  } else if (typeof input === "number") {
    console.log(`Число: ${input} x 2 = ${input * 2}`);
  } else {
    console.log(`Булеве значення: ${input ? "Істина" : "Хибність"}`);
  }
}

processInput("hello typescript");
processInput(42);
processInput(false);

type Fish = {
  swim: () => void;
  species: 'fish';
};

type Bird = {
  fly: () => void;
  species: 'bird';
};

type Animal = Fish | Bird;

function move(animal: Animal): void {
  if ('swim' in animal) {
    console.log("Це риба:");
    animal.swim();
  } else {
    console.log("Це птах:");
    animal.fly();
  }
}

const goldfish: Fish = { swim: () => console.log("Пливемо глибоко"), species: 'fish' };
const pigeon: Bird = { fly: () => console.log("Летимо високо"), species: 'bird' };

move(goldfish);
move(pigeon);

function printNameLength(name: string | null | undefined): void {
  if (name) {
    console.log(`Ім'я: ${name}, Довжина: ${name.length}`);
  } else {
    console.log("Ім'я не вказано (null або undefined).");
  }
}

printNameLength("Андрій");
printNameLength(null);
printNameLength(undefined);

