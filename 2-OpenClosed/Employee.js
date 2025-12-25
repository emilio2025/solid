// Employee.js - Clase base abstracta
class Employee {
  constructor(fullname, hoursWorked) {
    this.fullname = fullname;
    this.hoursWorked = hoursWorked;
  }

  getFullname() {
    return this.fullname;
  }

  getHoursWorked() {
    return this.hoursWorked;
  }

  // ✅ Método abstracto que cada subclase implementa
  // Permite extender sin modificar la clase base (Open/Closed)
  calculateSalary() {
    throw new Error('Method calculateSalary() must be implemented');
  }
}

module.exports = Employee;
