const StudentRepository = require('./StudentRepository');
const StudentExporter = require('./StudentExporter');

console.log('\n=== 1. SINGLE RESPONSIBILITY PRINCIPLE (SRP) ===\n');

// Crear repositorio (solo gestiona estudiantes)
const studentRepository = new StudentRepository();

console.log('📚 Estudiantes en el repositorio:');
studentRepository.getAll().forEach(student => {
  console.log(`   - ${student.getFullname()} (ID: ${student.getId()}) - Notas: ${student.getGrades().join(', ')}`);
});

// Crear exporter (solo exporta datos) - Responsabilidad separada
const exporter = new StudentExporter(studentRepository);

console.log('\n📤 Exportando estudiantes a CSV...');
exporter.export('1-SingleResponsibility/Students.csv');

console.log('\n✅ Principio aplicado: Cada clase tiene UNA sola responsabilidad');
console.log('   - StudentRepository: Solo gestiona estudiantes');
console.log('   - StudentExporter: Solo exporta a CSV\n');
