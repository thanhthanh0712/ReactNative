"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
class BankAccount {
    constructor(balance = 0) {
        this.balance = balance;
    }
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Deposited $${amount}`);
        }
        else {
            console.log(`Deposit amount must be positive`);
        }
    }
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance");
        }
        else if (amount < 0) {
            console.log("Withdraw must be positive");
        }
        else {
            this.balance -= amount;
            console.log(`Withdrew $${amount}`);
        }
    }
    getBalance() {
        return this.balance;
    }
}
exports.BankAccount = BankAccount;
