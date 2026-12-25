import { BankAccount } from "./bankAccount.js";
import { InsufficientFundsError } from "./bankErrors.js";

export class CurrentAccount extends BankAccount {
    constructor(owner: string, initialBalance: number, pin: string, readonly overdraftLimit: number) {
        super(owner, initialBalance, pin);
    }

    override withdraw(amount: number, pin: string): void {
        this.checkAmount(amount);
        this.checkPin(pin);
        const available = this.balance + this.overdraftLimit;
        if (amount > available) throw new InsufficientFundsError(amount, available);
        this.balance -= amount;
        this.log(`withdraw ${amount}`);
    }
}
