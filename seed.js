import mongoose from "mongoose";
import dotenv from "dotenv";
import EmployeeModel from "./models/Employee.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const employees = [
  {
    name: "Alice",
    age: 25,
    className: "A1",
    subjects: ["Math", "Physics"],
    attendance: true,
  },
  {
    name: "Bob",
    age: 28,
    className: "B1",
    subjects: ["Chemistry", "Biology"],
    attendance: false,
  },
  {
    name: "Charlie",
    age: 22,
    className: "C1",
    subjects: ["English", "History"],
    attendance: true,
  },
];

await EmployeeModel.insertMany(employees);
console.log("Sample employees inserted!");

await mongoose.disconnect();
