const fs = require('fs');

// ✅ StudentExporter: Responsabilidad ÚNICA - Exportar a CSV
// Separado del repositorio, solo se encarga de exportar datos
class StudentExporter {
  constructor(repository) {
    this.repository = repository;
  }

  export(filename = 'Students.csv') {
    const students = this.repository.getAll();
    let csvContent = 'Id;Fullname;Grades\n';

    for (const student of students) {
      csvContent += `${student.getId()};`;
      csvContent += `${student.getFullname()};`;
      csvContent += student.getGrades().join('|');
      csvContent += '\n';
    }

    try {
      fs.writeFileSync(filename, csvContent, 'utf16le');
      console.log(`✅ Archivo ${filename} exportado correctamente`);
      return true;
    } catch (error) {
      console.error('❌ Error al exportar:', error);
      return false;
    }
  }
}

module.exports = StudentExporter;
