let unknownData: unknown = "Початкове значення";

if (typeof unknownData === 'string') {
  console.log(`typeof: Це рядок. Довжина: ${unknownData.length}`);
}

unknownData = new Date();

if (unknownData instanceof Date) {
  console.log(`instanceof: Це об'єкт Date. Рік: ${unknownData.getFullYear()}`);
}
type Car = { brand: string, model: string };
type Moto = { brand: string, engineCC: number };

type Vehicle = Car | Moto;

function printDetails(vehicle: Vehicle): void {
  console.log(`Бренд: ${vehicle.brand}`);

  if ('model' in vehicle) {
    console.log(`Тип: Автомобіль, Модель: ${vehicle.model}`);
  } else {
    console.log(`Тип: Мотоцикл, Об'єм двигуна: ${vehicle.engineCC} CC`);
  }
}

const civic: Vehicle = { brand: "Honda", model: "Civic" };
const ninja: Vehicle = { brand: "Kawasaki", engineCC: 600 };

printDetails(civic);
printDetails(ninja);    

type SuccessResult = { status: 'success', data: string };
type ErrorResult = { status: 'error', code: number };

type ApiResult = SuccessResult | ErrorResult;

function handleApiResult(result: ApiResult): void {
  if (result.status === 'success') {
    console.log(`Успіх! Отримані дані: ${result.data.toUpperCase()}`);
  } else {
    console.log(`Помилка! Код: ${result.code}`);
  }
}

handleApiResult({ status: 'success', data: "замовлення прийнято" });
handleApiResult({ status: 'error', code: 500 });