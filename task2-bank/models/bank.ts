import type { BankAccount } from "./bankAccount.js";

export class Bank {
    private accounts: BankAccount[] = [];

    openAccount(account: BankAccount): void {
        this.accounts.push(account);
    }

    transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
        const from = this.findAccount(fromNo);
        const to = this.findAccount(toNo);
        from.withdraw(amount, pin);
        to.deposit(amount);
    }

    // overdrawn (negative) accounts are not counted as deposits
    getTotalDeposits(): number {
        let total = 0;
        for (const account of this.accounts) {
            if (account.currentBalance > 0) total += account.currentBalance;
        }
        return total;
    }

    private findAccount(accountNumber: string): BankAccount {
        const account = this.accounts.find((a) => a.accountNumber === accountNumber);
        if (!account) throw new Error(`account ${accountNumber} not found`);
        return account;
    }
}
