const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30,
  },
  age: { type: Number, min: 5 },
  favoriteFoods: { type: [String], default: ["pizza"] },
});

const Person = mongoose.model("person", personSchema);

module.exports = Person;
