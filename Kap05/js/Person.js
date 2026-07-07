"use strict";

class Person {
  constructor(name, alter, geschlecht) {
    this.name = name;
    this.alter = alter;
    this.geschlecht = geschlecht;
  }

  // hier Methoden einsetzen

  // Setter-Methoden
  setAlter(alter) {
    this.alter += alter;
  }

  // Getter-Methode
  getAlter() {
    return this.alter;
  }

  hatGeburtstag() {
    this.setAlter(1);
  }

  toString() {
    return "Name: " + this.name + ", Alter: " + this.alter + ", " + "Geschlecht: " + this.geschlecht;
  }
}