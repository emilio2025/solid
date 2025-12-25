const Student = require('./Student');
const StudentRepository = require('./StudentRepository');
const StudentExporter = require('./StudentExporter');

describe('1. Single Responsibility Principle - Tests', () => {
  let repository;

  beforeEach(() => {
    repository = new StudentRepository();
  });

  test('StudentRepository debe inicializar con 3 estudiantes', () => {
    expect(repository.getAll().length).toBe(3);
  });

  test('Debe obtener un estudiante por ID', () => {
    const student = repository.getById(1);
    expect(student.getFullname()).toBe("Pepito Pérez");
    expect(student.getGrades()).toEqual([3.0, 4.5]);
  });

  test('Debe agregar un nuevo estudiante', () => {
    const newStudent = new Student(4, "Emilio García", [4.5, 5.0]);
    repository.add(newStudent);
    expect(repository.getAll().length).toBe(4);
  });

  test('StudentExporter debe exportar correctamente', () => {
    const exporter = new StudentExporter(repository);
    const result = exporter.export('test-students.csv');
    expect(result).toBe(true);
    
    const fs = require('fs');
    if (fs.existsSync('test-students.csv')) {
      fs.unlinkSync('test-students.csv');
    }
  });

  test('Buscar ID inexistente debe retornar undefined (test fallará)', () => {
    const student = repository.getById(999);
    expect(student).toBe(null); // undefined !== null, fallará
  });
});
