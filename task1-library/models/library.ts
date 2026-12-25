import type { Book } from "./book.js";
import type { Member } from "./member.js";

export class Library {
    private books: Book[] = [];
    private members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    addMember(member: Member): void {
        this.members.push(member);
    }

    borrowBook(memberId: number, bookId: number): void {
        const member = this.findMember(memberId);
        const book = this.findBook(bookId);
        member.borrow(book);
        console.log(`${member.name} borrowed "${book.title}"`);
    }

    returnBook(memberId: number, bookId: number): void {
        const member = this.findMember(memberId);
        const book = this.findBook(bookId);
        member.returnBook(book);
        console.log(`${member.name} returned "${book.title}"`);
    }

    listAvailable(): Book[] {
        return this.books.filter((book) => book.isAvailable);
    }

    private findMember(memberId: number): Member {
        const member = this.members.find((m) => m.memberId === memberId);
        if (!member) throw new Error(`member ${memberId} not found`);
        return member;
    }

    private findBook(bookId: number): Book {
        const book = this.books.find((b) => b.id === bookId);
        if (!book) throw new Error(`book ${bookId} not found`);
        return book;
    }
}
