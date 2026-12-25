import type { Book } from "./book.js";

export class Member {
    private static nextId: number = 1;
    static readonly MAX_BOOKS = 3;
    readonly memberId: number;
    private borrowed: Book[] = [];

    constructor(public name: string) {
        this.memberId = Member.nextId++;
    }

    get borrowedCount(): number {
        return this.borrowed.length;
    }

    borrow(book: Book): void {
        if (this.borrowedCount >= Member.MAX_BOOKS) {
            throw new Error(`${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
        }
        book.markBorrowed();
        this.borrowed.push(book);
    }

    returnBook(book: Book): void {
        if (!this.borrowed.includes(book)) throw new Error(`${this.name} did not borrow "${book.title}"`);
        book.markReturned();
        this.borrowed = this.borrowed.filter((b) => b.id !== book.id);
    }
}
