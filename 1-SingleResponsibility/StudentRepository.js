const Student = require('./Student');
const FakeStorage = require('./FakeStorage');

// ✅ StudentRepository: Responsabilidad ÚNICA - Gestionar estudiantes
// Solo se encarga de operaciones CRUD, NO de exportar
class StudentRepository {
  constructor() {
    this.storage = new FakeStorage();
    this.initData();
  }

  initData() {
    this.storage.add(new Student(1, "Pepito Pérez", [3.0, 4.5]));
    this.storage.add(new Student(2, "Mariana López", [4.0, 5.0]));
    this.storage.add(new Student(3, "José Molina", [2.0, 3.0]));
  }

  getAll() {
    return this.storage.getAll();
  }

  add(student) {
    this.storage.add(student);
  }

  getById(id) {
    return this.storage.getAll().find(student => student.getId() === id);
  }
}

module.exports = StudentRepository;
