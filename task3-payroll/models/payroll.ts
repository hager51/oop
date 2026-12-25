import type { Employee } from "./employee.js";
import type { Repository } from "./repository.js";
import type { Department } from "./types.js";

export class Payroll {
    constructor(private repository: Repository<Employee>) {}

    totalPayroll(): number {
        let total = 0;
        for (const employee of this.repository.getAll()) total += employee.calculatePay();
        return total;
    }

    payrollByDepartment(): Map<Department, number> {
        const totals = new Map<Department, number>();
        for (const employee of this.repository.getAll()) {
            const current = totals.get(employee.department) ?? 0;
            totals.set(employee.department, current + employee.calculatePay());
        }
        return totals;
    }

    highestPaid(): Employee {
        const employees = this.repository.getAll();
        if (employees.length === 0) throw new Error("no employees");
        let highest = employees[0];
        for (const employee of employees) {
            if (employee.calculatePay() > highest.calculatePay()) highest = employee;
        }
        return highest;
    }
}
