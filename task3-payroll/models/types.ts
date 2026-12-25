export enum Department { Engineering, HR, Sales, Operations }

export enum EmployeeType {
    FullTime = "FULL_TIME",
    PartTime = "PART_TIME",
    Contractor = "CONTRACTOR",
}

export interface Entity {
    readonly id: number;
}

export interface Payable {
    calculatePay(): number;
}

export interface Printable {
    toReport(): string;
}

interface BaseData {
    id: number;
    name: string;
    department: Department;
}

export type EmployeeData =
    | (BaseData & { type: EmployeeType.FullTime; monthlySalary: number; bonus: number })
    | (BaseData & { type: EmployeeType.PartTime; hoursWorked: number; hourlyRate: number })
    | (BaseData & { type: EmployeeType.Contractor; projectFee: number });
