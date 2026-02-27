const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Assignment = require('../models/Assignment');

dotenv.config();

const assignments = [
  {
    title: 'Select All Employees',
    description: 'Practice basic SELECT queries on an employees table.',
    difficulty: 'Easy',
    question: 'Write a SQL query to retrieve all employees from the employees table.',
    tables: ['employees'],
    hints: [
      'Think about which SQL keyword retrieves all rows',
      'The * symbol has a special meaning in SELECT queries',
    ],
  },
  {
    title: 'Filter by Department',
    description: 'Use WHERE clause to filter employees by department.',
    difficulty: 'Easy',
    question: 'Write a SQL query to find all employees who work in the "Engineering" department.',
    tables: ['employees'],
    hints: [
      'You need to filter rows based on a condition',
      'The WHERE clause is used to filter results',
      'String values in SQL are wrapped in single quotes',
    ],
  },
  {
    title: 'Top Earning Employees',
    description: 'Use ORDER BY and LIMIT to find highest paid employees.',
    difficulty: 'Medium',
    question: 'Write a SQL query to find the top 5 highest paid employees, showing their name and salary.',
    tables: ['employees'],
    hints: [
      'Think about how to sort results in descending order',
      'ORDER BY can sort in ASC or DESC direction',
      'LIMIT restricts how many rows are returned',
    ],
  },
  {
    title: 'Department wise average salary',
    description: 'Use GROUP BY and aggregate functions to analyze salaries.',
    difficulty: 'Medium',
    question: 'Write a SQL query to find the average salary for each department, ordered by average salary descending.',
    tables: ['employees'],
    hints: [
      'You need to group rows by department',
      'AVG() is an aggregate function',
      'GROUP BY groups rows with the same value',
    ],
  },
  {
    title: 'Employee Order Join',
    description: 'Practice JOIN queries across employees and orders tables.',
    difficulty: 'Hard',
    question: 'Write a SQL query to find all employees and their total number of orders. Include employees with no orders too.',
    tables: ['employees', 'orders'],
    hints: [
      'You need to combine data from two tables',
      'Think about which type of JOIN includes rows with no match',
      'COUNT() counts the number of rows',
      'LEFT JOIN keeps all rows from the left table',
    ],
  },
];

const seedMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    // Clear existing assignments
    await Assignment.deleteMany({});
    console.log('Cleared existing assignments');

    // Insert new assignments
    await Assignment.insertMany(assignments);
    console.log(`Inserted ${assignments.length} assignments`);

    mongoose.connection.close();
    console.log('Done! MongoDB seeded successfully');
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedMongo();