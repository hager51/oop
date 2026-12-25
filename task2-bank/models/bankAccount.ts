import { InsufficientFundsError, InvalidAmountError } from "./bankErrors.js";

export class BankAccount {
    private static nextId: number = 1001;
    readonly accountNumber: string;
    protected balance: number;
    #pin: string;
    private transactions: string[] = [];

    constructor(public owner: string, initialBalance: number, pin: string) {
        if (initialBalance < 0) throw new InvalidAmountError("negative initial balance is not allowed");
        this.accountNumber = `EG-${BankAccount.nextId++}`;
        this.balance = initialBalance;
        this.#pin = pin;
    }

    get currentBalance(): number {
        return this.balance;
    }

    get history(): readonly string[] {
        return [...this.transactions];
    }

    verifyPin(pin: string): boolean {
        return this.#pin === pin;
    }

    deposit(amount: number): void {
        this.checkAmount(amount);
        this.balance += amount;
        this.log(`deposit ${amount}`);
    }

    withdraw(amount: number, pin: string): void {
        this.checkAmount(amount);
        this.checkPin(pin);
        if (amount > this.balance) throw new InsufficientFundsError(amount, this.balance);
        this.balance -= amount;
        this.log(`withdraw ${amount}`);
    }

    protected checkAmount(amount: number): void {
        if (amount <= 0) throw new InvalidAmountError("amount must be greater than 0");
    }

    protected checkPin(pin: string): void {
        if (!this.verifyPin(pin)) throw new Error("wrong pin");
    }

    protected log(message: string): void {
        this.transactions.push(message);
    }
}
