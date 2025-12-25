const Employee = require('./Employee');

// ✅ EmployeeContractor: Nueva extensión sin modificar código existente
class EmployeeContractor extends Employee {
  constructor(fullname, hoursWorked) {
    super(fullname, hoursWorked);
  }

  calculateSalary() {
    const hourValue = 25000;
    return hourValue * this.hoursWorked;
  }
}

module.exports = EmployeeContractor;
