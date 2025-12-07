import gql from 'graphql-tag';

export const typeDefs = gql`
  type Employee {
    id: ID!
    name: String!
    age: Int!
    className: String
    subjects: [String]
    attendance: Boolean
    flagged: Boolean  
  }

  type Query {
    employees: [Employee]
    employee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(
      name: String!
      age: Int!
      className: String
      subjects: [String]
      attendance: Boolean
    ): Employee

    updateEmployee(
      id: ID!
      name: String
      age: Int
      className: String
      subjects: [String]
      attendance: Boolean
    ): Employee

    flagEmployee(id: ID!, flagged: Boolean!): Employee
    deleteEmployee(id: ID!): ID
  }
`;
