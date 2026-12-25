import { Book } from "./models/book.js";
import { Library } from "./models/library.js";
import { Member } from "./models/member.js";

const library = new Library();

const books = [
    new Book("Clean Code", "Robert Martin", 2008),
    new Book("The Pragmatic Programmer", "Andrew Hunt", 1999),
    new Book("Refactoring", "Martin Fowler", 1999),
    new Book("Design Patterns", "Erich Gamma", 1994),
];
for (const book of books) library.addBook(book);

library.addMember(new Member("Ahmed"));
library.addMember(new Member("Mona"));

for (const book of library.listAvailable()) console.log(book.describe());

function tryRun(action: () => void): void {
    try {
        action();
    } catch (e) {
        if (e instanceof Error) console.log(`Error: ${e.message}`);
    }
}

tryRun(() => library.borrowBook(1, 1));
tryRun(() => library.borrowBook(1, 2));
tryRun(() => library.borrowBook(1, 3));
tryRun(() => library.borrowBook(1, 4));
tryRun(() => library.returnBook(1, 1));

console.log(`Available books: ${library.listAvailable().length}`);
console.log(`Total books created: ${Book.getTotalBooks()}`);
