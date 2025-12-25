const EmployeeFullTime = require('./EmployeeFullTime');
const EmployeePartTime = require('./EmployeePartTime');
const EmployeeContractor = require('./EmployeeContractor');

describe('2. Open/Closed Principle - Tests', () => {
  
  test('EmployeeFullTime debe calcular salario correctamente', () => {
    const employee = new EmployeeFullTime("Pepito Pérez", 160);
    expect(employee.calculateSalary()).toBe(30000 * 160);
  });

  test('EmployeePartTime debe calcular salario sin horas extras', () => {
    const employee = new EmployeePartTime("Manuel López", 160);
    expect(employee.calculateSalary()).toBe(20000 * 160);
  });

  test('EmployeePartTime debe incluir compensación por horas extras', () => {
    const employee = new EmployeePartTime("Manuel López", 180);
    const baseSalary = 20000 * 180;
    const extraCompensation = 5000 * 20; // 180 - 160 = 20 días extra
    expect(employee.calculateSalary()).toBe(baseSalary + extraCompensation);
  });

  test('EmployeeContractor debe calcular salario correctamente', () => {
    const employee = new EmployeeContractor("Emilio García", 120);
    expect(employee.calculateSalary()).toBe(25000 * 120);
  });

  test('Empleado debe tener nombre y horas trabajadas', () => {
    const employee = new EmployeeFullTime("Test User", 100);
    expect(employee.getFullname()).toBe("Test User");
    expect(employee.getHoursWorked()).toBe(100);
  });

  test('EmployeePartTime con 200 horas debe tener compensación (test fallará)', () => {
    const employee = new EmployeePartTime("Test", 200);
    const baseSalary = 20000 * 200;
    const wrongCompensation = 5000 * 30; // Debería ser 40, no 30
    expect(employee.calculateSalary()).toBe(baseSalary + wrongCompensation);
  });
});
