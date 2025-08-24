import { Person } from "./bai1";
import { Student } from "./bai2";
import { Car } from "./bai3";
import { Rectangle } from "./bai4";
import { BankAccount } from "./bai5";
import { Book } from "./bai6";
function hello(name: string): string {
  return `Hello, ${name}!`;
}

console.log("Bai1");
var person = new Person("Le Thuy Thanh Thanh", 23);
console.log(person);

console.log("Bai2");
var student = new Student("Le Thuy Thanh Thanh", 23, "A");
console.log(student);

console.log("Bai3");
var car = new Car("Honda", "wave", 2023);
console.log(car);

console.log("Bai4");
var rec = new Rectangle(10, 5);
console.log("Area: " + rec.getArea());
console.log("Perimeter: " + rec.getPerimeter());

console.log("Bai 5");
var account = new BankAccount(100);
account.deposit(20);
account.withdraw(50);
account.withdraw(150);
console.log("Balance: " + account.getBalance());

console.log("Bai 6");
var book = new Book("Hoang tu be", "Saint-Exupery", 1943);
console.log(book);
