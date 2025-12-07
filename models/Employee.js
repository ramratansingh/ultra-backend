import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  className: { type: String },
  subjects: [String],
  attendance: { type: Boolean, default: false },
  flagged: { type: Boolean, default: false },
}, { timestamps: true });

const EmployeeModel = mongoose.model('Employee', employeeSchema);

export default EmployeeModel;
