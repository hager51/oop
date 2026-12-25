import { Bank } from "./models/bank.js";
import { InsufficientFundsError, InvalidAmountError } from "./models/bankErrors.js";
import { CurrentAccount } from "./models/currentAccount.js";
import { SavingsAccount } from "./models/savingsAccount.js";

function money(value: number): string {
    return value.toLocaleString("en-US");
}

function tryRun(action: () => void): void {
    try {
        action();
    } catch (e) {
        if (e instanceof InsufficientFundsError) console.log(`InsufficientFunds: ${e.message}`);
        else if (e instanceof InvalidAmountError) console.log(`InvalidAmount: ${e.message}`);
        else if (e instanceof Error) console.log(`Error: ${e.message}`);
    }
}

const bank = new Bank();
const sara = new SavingsAccount("Sara", 10000, "1234", 0.12);
const omar = new CurrentAccount("Omar", 2000, "5678", 5000);
bank.openAccount(sara);
bank.openAccount(omar);

console.log(`Opened ${sara.accountNumber} for ${sara.owner} (Savings, ${money(sara.currentBalance)} EGP)`);
console.log(`Opened ${omar.accountNumber} for ${omar.owner} (Current, ${money(omar.currentBalance)} EGP, overdraft ${money(omar.overdraftLimit)})`);

tryRun(() => {
    bank.transfer(sara.accountNumber, omar.accountNumber, 1500, "1234");
    console.log(`Transfer 1,500 EGP ${sara.accountNumber} -> ${omar.accountNumber}: done`);
});

tryRun(() => {
    omar.withdraw(6000, "5678");
    console.log(`Omar withdrew 6,000 EGP -> balance ${money(omar.currentBalance)} EGP`);
});

tryRun(() => omar.withdraw(4000, "5678"));

tryRun(() => {
    const interest = sara.addMonthlyInterest();
    console.log(`Sara monthly interest added: ${money(interest)} EGP`);
});

tryRun(() => sara.deposit(-50));

console.log(`Total deposits: ${money(bank.getTotalDeposits())} EGP`);
