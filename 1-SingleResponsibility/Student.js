// Student.js - Modelo de estudiante
class Student {
  constructor(id, fullname, grades) {
    this.id = id;
    this.fullname = fullname;
    this.grades = grades || [];
  }

  getId() {
    return this.id;
  }

  getFullname() {
    return this.fullname;
  }

  getGrades() {
    return this.grades;
  }
}

module.exports = Student;
