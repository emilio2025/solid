const EmployeeFullTime = require('./EmployeeFullTime');
const EmployeePartTime = require('./EmployeePartTime');
const EmployeeContractor = require('./EmployeeContractor');

console.log('\n=== 2. OPEN/CLOSED PRINCIPLE (OCP) ===\n');

// ✅ Función cerrada para modificación, abierta para extensión
function calculateSalaryMonthly(employees) {
  for (const employee of employees) {
    const salary = employee.calculateSalary();
    console.log(`   Empleado: ${employee.getFullname()}, Pago: $${salary.toLocaleString()}`);
  }
}

// Crear empleados de diferentes tipos
const employees = [];
employees.push(new EmployeeFullTime("Pepito Pérez", 160));
employees.push(new EmployeePartTime("Manuel López", 180));
employees.push(new EmployeeContractor("Emilio García", 120));

console.log('💰 Cálculo de salarios mensuales:');
calculateSalaryMonthly(employees);

console.log('\n✅ Principio aplicado: Abierto para extensión, cerrado para modificación');
console.log('   - Podemos agregar nuevos tipos de empleados sin modificar calculateSalaryMonthly()');
console.log('   - Cada empleado define su propio cálculo de salario\n');
