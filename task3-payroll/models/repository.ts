import type { Entity } from "./types.js";

export class Repository<T extends Entity> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    remove(id: number): void {
        this.items = this.items.filter((item) => item.id !== id);
    }

    getAll(): T[] {
        return [...this.items];
    }

    filter(predicate: (item: T) => boolean): T[] {
        return this.items.filter(predicate);
    }

    find(id: number): T | undefined;
    find(predicate: (item: T) => boolean): T | undefined;
    find(query: number | ((item: T) => boolean)): T | undefined {
        if (typeof query === "number") return this.items.find((item) => item.id === query);
        return this.items.find(query);
    }
}
