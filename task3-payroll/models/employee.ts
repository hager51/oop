import { Department, EmployeeType } from "./types.js";
import type { EmployeeData, Entity, Payable, Printable } from "./types.js";

// all employee classes are in one file to avoid circular imports with the factory
export abstract class Employee implements Entity, Payable, Printable {
    abstract readonly type: EmployeeType;

    constructor(readonly id: number, readonly name: string, readonly department: Department) {}

    abstract calculatePay(): number;

    toReport(): string {
        const pay = this.calculatePay().toLocaleString("en-US", { minimumFractionDigits: 2 });
        return `${this.id} | ${this.name} | ${Department[this.department]} | ${pay} EGP`;
    }

    static create(data: EmployeeData): Employee {
        switch (data.type) {
            case EmployeeType.FullTime:
                return new FullTimeEmployee(data.id, data.name, data.department, data.monthlySalary, data.bonus);
            case EmployeeType.PartTime:
                return new PartTimeEmployee(data.id, data.name, data.department, data.hoursWorked, data.hourlyRate);
            case EmployeeType.Contractor:
                return new Contractor(data.id, data.name, data.department, data.projectFee);
        }
    }
}

export class FullTimeEmployee extends Employee {
    private static readonly TAX_RATE = 0.1;
    readonly type = EmployeeType.FullTime;

    constructor(id: number, name: string, department: Department, private monthlySalary: number, private bonus: number) {
        super(id, name, department);
    }

    override calculatePay(): number {
        return (this.monthlySalary + this.bonus) * (1 - FullTimeEmployee.TAX_RATE);
    }
}

export class PartTimeEmployee extends Employee {
    private static readonly REGULAR_HOURS = 120;
    private static readonly OVERTIME_RATE = 1.5;
    readonly type = EmployeeType.PartTime;

    constructor(id: number, name: string, department: Department, private hoursWorked: number, private hourlyRate: number) {
        super(id, name, department);
    }

    override calculatePay(): number {
        const regular = Math.min(this.hoursWorked, PartTimeEmployee.REGULAR_HOURS);
        const overtime = this.hoursWorked - regular;
        return (regular + overtime * PartTimeEmployee.OVERTIME_RATE) * this.hourlyRate;
    }
}

export class Contractor extends Employee {
    readonly type = EmployeeType.Contractor;

    constructor(id: number, name: string, department: Department, private projectFee: number) {
        super(id, name, department);
    }

    override calculatePay(): number {
        return this.projectFee;
    }

    override toReport(): string {
        return `${super.toReport()} (external)`;
    }
}
