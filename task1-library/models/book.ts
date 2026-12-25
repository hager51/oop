import type { LibraryItem } from "./libraryItem.js";

export class Book implements LibraryItem {
    private static nextId: number = 1;
    readonly id: number;
    private _isBorrowed: boolean = false;

    constructor(public title: string, public author: string, private _year: number, public isbn?: string) {
        this.year = _year;
        this.id = Book.nextId++;
    }

    get year(): number {
        return this._year;
    }

    set year(value: number) {
        if (value > new Date().getFullYear() || value < 1450) throw new Error(`invalid year: ${value}`);
        this._year = value;
    }

    get isAvailable(): boolean {
        return !this._isBorrowed;
    }

    markBorrowed(): void {
        if (this._isBorrowed) throw new Error(`"${this.title}" is already borrowed`);
        this._isBorrowed = true;
    }

    markReturned(): void {
        if (!this._isBorrowed) throw new Error(`"${this.title}" is not borrowed`);
        this._isBorrowed = false;
    }

    describe(): string {
        const status = this.isAvailable ? "available" : "borrowed";
        return `#${this.id} ${this.title} by ${this.author} (${this.year}) - ${status}`;
    }

    static getTotalBooks(): number {
        return Book.nextId - 1;
    }
}
