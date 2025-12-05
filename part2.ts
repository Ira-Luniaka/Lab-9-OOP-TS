type Point = {
  readonly x: number;
  readonly y: number;
};

const p: Point = { x: 10, y: 20 };

console.log(`Точка p: (${p.x}, ${p.y})`);

let data: unknown;
data = "Привіт, TypeScript!";

let message: string = data as string;

console.log(`Значення з type assertion: ${message.toUpperCase()}`);

function calculateArea(width: number, height: number): number {
  return width * height;
}

const area = calculateArea(5, 8);
console.log(`Площа: ${area}`);