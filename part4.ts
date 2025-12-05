interface Animal {
  name: string;
  speak(): void;
}

class Dog implements Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
  speak(): void {
    console.log(`${this.name} гавкає: Гав-гав!`);
  }
}

const myDog = new Dog("Барон");
myDog.speak();

type NameType = { name: string };
type AgeType = { age: number };
type Pet = NameType & AgeType;

const petData: Pet = {
  name: "Кітті",
  age: 3
};

console.log(`Мій улюбленець ${petData.name} має вік ${petData.age} роки.`);