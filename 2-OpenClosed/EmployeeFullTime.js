const Employee = require('./Employee');

// ✅ EmployeeFullTime: Abierto para extensión
class EmployeeFullTime extends Employee {
  constructor(fullname, hoursWorked) {
    super(fullname, hoursWorked);
  }

  calculateSalary() {
    const hourValue = 30000;
    return hourValue * this.hoursWorked;
  }
}

module.exports = EmployeeFullTime;
