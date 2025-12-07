// resolvers.js
import EmployeeModel from '../models/Employee.js';

export const resolvers = {
  Query: {
    employees: async () => await EmployeeModel.find(),
    employee: async (_, { id }) => await EmployeeModel.findById(id),
  },
  Mutation: {
    addEmployee: async (_, args) => {
      const employee = new EmployeeModel(args);
      return await employee.save();
    },
    updateEmployee: async (_, { id, ...updates }) => {
      return await EmployeeModel.findByIdAndUpdate(id, updates, { new: true });
    },
    flagEmployee: async (_, { id, flagged }) => {
      return await EmployeeModel.findByIdAndUpdate(id, { flagged }, { new: true });
    },
    deleteEmployee: async (_, { id }) => {
      await EmployeeModel.findByIdAndDelete(id);
      return id;
    },
  },
};
