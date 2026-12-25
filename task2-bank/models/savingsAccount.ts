import { BankAccount } from "./bankAccount.js";

export class SavingsAccount extends BankAccount {
    private static readonly MAX_WITHDRAWALS = 3;
    private withdrawalsCount: number = 0;
    private currentMonth: number = new Date().getMonth();

    constructor(owner: string, initialBalance: number, pin: string, private interestRate: number) {
        super(owner, initialBalance, pin);
    }

    addMonthlyInterest(): number {
        const interest = (this.balance * this.interestRate) / 12;
        this.balance += interest;
        this.log(`interest ${interest}`);
        return interest;
    }

    override withdraw(amount: number, pin: string): void {
        const month = new Date().getMonth();
        if (month !== this.currentMonth) {
            this.currentMonth = month;
            this.withdrawalsCount = 0;
        }
        if (this.withdrawalsCount >= SavingsAccount.MAX_WITHDRAWALS) {
            throw new Error(`only ${SavingsAccount.MAX_WITHDRAWALS} withdrawals per month are allowed`);
        }
        super.withdraw(amount, pin);
        this.withdrawalsCount++;
    }
}
