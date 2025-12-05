type User = {
  id: number;
  name: string;
  age: number;
};

type Admin = User & {
  role: "admin";
};

const exampleUser: User = { id: 10, name: "Олена", age: 30 };
const exampleAdmin: Admin = { id: 20, name: "Максим", age: 45, role: "admin" };

console.log(`Користувач: ${exampleUser.name}, Адмін: ${exampleAdmin.name}`);

type Status = "loading" | "success" | "error";

function updateStatus(status: Status): void {
  console.log(`Повідомлення про статус: ${status}`);
}

updateStatus("success");

type Contact = {
  email: string; 
};

type Profile = {
  username: string; 
};

type FullProfile = Contact & Profile; 

const fullData: FullProfile = {
  email: "test@example.com",
  username: "crypto_trader_9"
};

console.log("--- Full Profile ---");
console.log(`Email: ${fullData.email}`);
console.log(`Username: ${fullData.username}`);
