export class BankAccount {
  balance: number;

  constructor(balance: number = 0) {
    this.balance = balance;
  }

  deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited $${amount}`);
    } else {
      console.log(`Deposit amount must be positive`);
    }
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Insufficient balance");
    } else if (amount < 0) {
      console.log("Withdraw must be positive");
    } else {
      this.balance -= amount;
      console.log(`Withdrew $${amount}`);
    }
  }

  getBalance(): number {
    return this.balance;
  }
}
