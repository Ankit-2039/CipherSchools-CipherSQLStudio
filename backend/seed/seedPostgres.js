const dotenv = require('dotenv');
dotenv.config();  // MUST be first

const pool = require('../config/postgres');  // comes after dotenv

const seedPostgres = async () => {
  try {

    // Drop tables if they exist (clean start)
    await pool.query(`DROP TABLE IF EXISTS orders`);
    await pool.query(`DROP TABLE IF EXISTS employees`);
    console.log('Dropped existing tables');

    // Create employees table
    await pool.query(`
      CREATE TABLE employees (
        id        SERIAL PRIMARY KEY,
        name      VARCHAR(100) NOT NULL,
        department VARCHAR(100) NOT NULL,
        salary    NUMERIC(10, 2) NOT NULL,
        joined_at DATE NOT NULL
      )
    `);
    console.log('Created employees table');

    // Create orders table
    await pool.query(`
      CREATE TABLE orders (
        id          SERIAL PRIMARY KEY,
        employee_id INT REFERENCES employees(id),
        product     VARCHAR(100) NOT NULL,
        amount      NUMERIC(10, 2) NOT NULL,
        order_date  DATE NOT NULL
      )
    `);
    console.log('Created orders table');

    // Insert sample employees
    await pool.query(`
      INSERT INTO employees (name, department, salary, joined_at) VALUES
        ('Alice Johnson',  'Engineering',  95000, '2020-01-15'),
        ('Bob Smith',      'Marketing',    72000, '2019-03-22'),
        ('Carol White',    'Engineering',  88000, '2021-06-10'),
        ('David Brown',    'HR',           65000, '2018-11-05'),
        ('Eva Martinez',   'Engineering',  102000,'2022-02-28'),
        ('Frank Wilson',   'Marketing',    68000, '2020-07-19'),
        ('Grace Lee',      'Finance',      91000, '2019-09-14'),
        ('Henry Taylor',   'HR',           63000, '2021-04-03'),
        ('Iris Anderson',  'Finance',      87000, '2020-12-01'),
        ('Jack Thompson',  'Engineering',  97000, '2023-01-20')
    `);
    console.log('Inserted 10 employees');

    // Insert sample orders
    await pool.query(`
      INSERT INTO orders (employee_id, product, amount, order_date) VALUES
        (1, 'Laptop',     1200.00, '2023-01-10'),
        (1, 'Monitor',     350.00, '2023-03-15'),
        (2, 'Keyboard',     85.00, '2023-02-20'),
        (3, 'Laptop',     1200.00, '2023-04-05'),
        (5, 'Headphones',  250.00, '2023-05-12'),
        (5, 'Webcam',      150.00, '2023-06-18'),
        (7, 'Monitor',     350.00, '2023-07-22'),
        (9, 'Keyboard',     85.00, '2023-08-30'),
        (10,'Laptop',     1200.00, '2023-09-14'),
        (10,'Mouse',        45.00, '2023-10-01')
    `);
    console.log('Inserted 10 orders');

    console.log('Done! PostgreSQL seeded successfully');
    process.exit(0);

  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedPostgres();