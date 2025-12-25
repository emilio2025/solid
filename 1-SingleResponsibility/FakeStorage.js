// FakeStorage.js - Almacenamiento en memoria
class FakeStorage {
  constructor() {
    this.collection = [];
  }

  add(item) {
    this.collection.push(item);
    return item;
  }

  remove(item) {
    const index = this.collection.indexOf(item);
    if (index > -1) {
      this.collection.splice(index, 1);
    }
    return item;
  }

  getAll() {
    return this.collection;
  }
}

module.exports = FakeStorage;
