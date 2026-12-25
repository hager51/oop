import { Employee } from "./models/employee.js";
import { Payroll } from "./models/payroll.js";
import { Repository } from "./models/repository.js";
import { Department, EmployeeType } from "./models/types.js";

const repository = new Repository<Employee>();

const employees = [
    Employee.create({ type: EmployeeType.FullTime, id: 1, name: "Mona", department: Department.Engineering, monthlySalary: 25000, bonus: 5000 }),
    Employee.create({ type: EmployeeType.PartTime, id: 2, name: "Karim", department: Department.Sales, hoursWorked: 135, hourlyRate: 65 }),
    Employee.create({ type: EmployeeType.Contractor, id: 3, name: "Youssef", department: Department.Engineering, projectFee: 40000 }),
    Employee.create({ type: EmployeeType.FullTime, id: 4, name: "Salma", department: Department.HR, monthlySalary: 18000, bonus: 2000 }),
    Employee.create({ type: EmployeeType.PartTime, id: 5, name: "Ali", department: Department.Operations, hoursWorked: 100, hourlyRate: 80 }),
    Employee.create({ type: EmployeeType.Contractor, id: 6, name: "Nour", department: Department.Sales, projectFee: 12000 }),
];
for (const employee of employees) repository.add(employee);

for (const employee of repository.getAll()) console.log(employee.toReport());

const payroll = new Payroll(repository);
console.log(`Total payroll: ${payroll.totalPayroll().toLocaleString("en-US")} EGP`);

const byDepartment: string[] = [];
for (const [department, total] of payroll.payrollByDepartment()) {
    byDepartment.push(`${Department[department]}: ${total.toLocaleString("en-US")}`);
}
console.log(byDepartment.join(" · "));

const top = payroll.highestPaid();
console.log(`Highest paid: ${top.name} (${top.calculatePay().toLocaleString("en-US")} EGP)`);

console.log(repository.find(3)?.name);
console.log(repository.find((e) => e.name === "Mona")?.id);
