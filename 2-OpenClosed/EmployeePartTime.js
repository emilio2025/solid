const Employee = require('./Employee');

// ✅ EmployeePartTime: Abierto para extensión
class EmployeePartTime extends Employee {
  constructor(fullname, hoursWorked) {
    super(fullname, hoursWorked);
  }

  calculateSalary() {
    const hourValue = 20000;
    let salary = hourValue * this.hoursWorked;

    // Compensación por horas extras
    if (this.hoursWorked > 160) {
      const effortCompensation = 5000;
      const extraDays = this.hoursWorked - 160;
      salary += effortCompensation * extraDays;
    }

    return salary;
  }
}

module.exports = EmployeePartTime;
