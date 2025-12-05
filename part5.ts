type User = {
  id: number;
  name: string;
  age: number;
};

type UserPreview = Omit<User, 'age'> & {
  displayName: string;
};

const userPreviewData: UserPreview = {
  id: 42,
  name: "Віктор Коваленко",
  displayName: "Viktor_K_2025"
};

console.log("--- User Preview Data ---");
console.log(`ID: ${userPreviewData.id}`);
console.log(`Name: ${userPreviewData.name}`);
console.log(`Display Name: ${userPreviewData.displayName}`);

const usersList: ReadonlyArray<User> = [
  { id: 1, name: "Софія", age: 24 },
  { id: 2, name: "Данило", age: 31 }
];

console.log(`Кількість користувачів: ${usersList.length}`);