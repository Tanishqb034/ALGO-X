export interface SqlQueryItem {
  id: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  query: string;
  explanation: string;
}

export const TOP_110_SQL_QUERIES: SqlQueryItem[] = [
  // 1 to 30: Easy
  {
    id: 1,
    title: 'Select all records from a table',
    difficulty: 'Easy',
    query: `SELECT * FROM employees;`,
    explanation: 'Retrieves all columns and all rows from the specified table.'
  },
  {
    id: 2,
    title: 'Select specific columns from a table',
    difficulty: 'Easy',
    query: `SELECT first_name, last_name, salary \nFROM employees;`,
    explanation: 'Returns only the requested column projections to optimize network and memory footprint.'
  },
  {
    id: 3,
    title: 'Filter records using WHERE clause',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE department_id = 10;`,
    explanation: 'Filters rows returning only tuples satisfying the boolean predicate.'
  },
  {
    id: 4,
    title: 'Sort records in ascending order',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nORDER BY salary ASC;`,
    explanation: 'Orders result tuples by salary from lowest to highest (ASC is default).'
  },
  {
    id: 5,
    title: 'Sort records in descending order',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nORDER BY salary DESC;`,
    explanation: 'Orders records from highest to lowest salary value.'
  },
  {
    id: 6,
    title: 'Count total number of records in a table',
    difficulty: 'Easy',
    query: `SELECT COUNT(*) AS total_employees \nFROM employees;`,
    explanation: 'COUNT(*) calculates all rows including those with NULL column values.'
  },
  {
    id: 7,
    title: 'Find the maximum salary',
    difficulty: 'Easy',
    query: `SELECT MAX(salary) AS max_salary \nFROM employees;`,
    explanation: 'Returns the highest numeric value in the salary column.'
  },
  {
    id: 8,
    title: 'Find the minimum salary',
    difficulty: 'Easy',
    query: `SELECT MIN(salary) AS min_salary \nFROM employees;`,
    explanation: 'Returns the smallest numeric value in the salary column.'
  },
  {
    id: 9,
    title: 'Calculate the average salary',
    difficulty: 'Easy',
    query: `SELECT ROUND(AVG(salary), 2) AS avg_salary \nFROM employees;`,
    explanation: 'Computes arithmetic mean ignoring NULL values, rounded to two decimals.'
  },
  {
    id: 10,
    title: 'Find the sum of all salaries',
    difficulty: 'Easy',
    query: `SELECT SUM(salary) AS total_payroll \nFROM employees;`,
    explanation: 'Calculates the aggregate cumulative sum of salary across the entire table.'
  },
  {
    id: 11,
    title: 'Display the first 5 records in SQL',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nLIMIT 5;`,
    explanation: 'LIMIT restricts the returned tuple count (in SQL Server use TOP 5, in Oracle FETCH FIRST 5 ROWS ONLY).'
  },
  {
    id: 12,
    title: 'Find distinct values in a column',
    difficulty: 'Easy',
    query: `SELECT DISTINCT department_id \nFROM employees;`,
    explanation: 'Eliminates duplicate row values to produce a set of unique departments.'
  },
  {
    id: 13,
    title: 'Filter records with multiple conditions using AND',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE department_id = 10 AND salary > 60000;`,
    explanation: 'Returns rows where both boolean conditions evaluate to TRUE.'
  },
  {
    id: 14,
    title: 'Filter records with multiple conditions using OR',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE department_id = 10 OR salary > 100000;`,
    explanation: 'Returns rows satisfying either or both criteria.'
  },
  {
    id: 15,
    title: 'Find records where a column value is NULL',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE manager_id IS NULL;`,
    explanation: 'Checks for unknown/missing values using IS NULL (never use = NULL).'
  },
  {
    id: 16,
    title: 'Find records where a column value is NOT NULL',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE commission_pct IS NOT NULL;`,
    explanation: 'Filters out tuples with NULL values in the specified column.'
  },
  {
    id: 17,
    title: 'Find records using the LIKE operator',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE first_name LIKE 'J%';`,
    explanation: 'Matches names beginning with "J" using % wildcard.'
  },
  {
    id: 18,
    title: 'Find records using the IN operator',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE department_id IN (10, 20, 30);`,
    explanation: 'Shorthand for multiple OR conditions evaluating membership in a discrete list.'
  },
  {
    id: 19,
    title: 'Find records within a range using BETWEEN',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE salary BETWEEN 50000 AND 80000;`,
    explanation: 'Inclusive range filter (equivalent to salary >= 50000 AND salary <= 80000).'
  },
  {
    id: 20,
    title: 'Alias column names',
    difficulty: 'Easy',
    query: `SELECT first_name AS "Given Name", salary * 12 AS "Annual Compensation" \nFROM employees;`,
    explanation: 'Renames projected headers using AS keyword for clarity.'
  },
  {
    id: 21,
    title: 'Concatenate two columns',
    difficulty: 'Easy',
    query: `SELECT CONCAT(first_name, ' ', last_name) AS full_name \nFROM employees;\n-- Or in PostgreSQL/SQLite: first_name || ' ' || last_name`,
    explanation: 'Combines multiple text strings with a space delimiter.'
  },
  {
    id: 22,
    title: 'Convert text to uppercase',
    difficulty: 'Easy',
    query: `SELECT UPPER(first_name) AS name_caps \nFROM employees;`,
    explanation: 'Converts alphabetical string characters to capital letters.'
  },
  {
    id: 23,
    title: 'Convert text to lowercase',
    difficulty: 'Easy',
    query: `SELECT LOWER(email) AS email_lower \nFROM employees;`,
    explanation: 'Converts text characters to lowercase.'
  },
  {
    id: 24,
    title: 'Get the current date',
    difficulty: 'Easy',
    query: `SELECT CURRENT_DATE AS today; \n-- Or NOW() / GETDATE() / SYSDATE depending on RDBMS dialect`,
    explanation: 'Returns today date without time component.'
  },
  {
    id: 25,
    title: 'Get the length of a string',
    difficulty: 'Easy',
    query: `SELECT first_name, LENGTH(first_name) AS char_count \nFROM employees;`,
    explanation: 'Computes character count of text attributes.'
  },
  {
    id: 26,
    title: 'Round a number to 2 decimal places',
    difficulty: 'Easy',
    query: `SELECT ROUND(salary * 1.085, 2) AS adjusted_salary \nFROM employees;`,
    explanation: 'Rounds numeric calculations to 2 decimal precision.'
  },
  {
    id: 27,
    title: 'Find employees with salary greater than 50000',
    difficulty: 'Easy',
    query: `SELECT employee_id, first_name, salary \nFROM employees \nWHERE salary > 50000 \nORDER BY salary DESC;`,
    explanation: 'Filters high earners ordered descending.'
  },
  {
    id: 28,
    title: 'Find the first name starting with \'A\'',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE first_name LIKE 'A%';`,
    explanation: 'Uses case-sensitive or ILIKE pattern matching prefix character "A".'
  },
  {
    id: 29,
    title: 'Sort by multiple columns',
    difficulty: 'Easy',
    query: `SELECT department_id, salary, first_name \nFROM employees \nORDER BY department_id ASC, salary DESC;`,
    explanation: 'Sorts primarily by department ascending, breaking ties by salary descending.'
  },
  {
    id: 30,
    title: 'Use NOT operator',
    difficulty: 'Easy',
    query: `SELECT * \nFROM employees \nWHERE NOT (department_id = 10);`,
    explanation: 'Negates logical expressions (equivalent to department_id <> 10).'
  },

  // 31 to 70: Medium
  {
    id: 31,
    title: 'Find the number of employees in each department',
    difficulty: 'Medium',
    query: `SELECT department_id, COUNT(*) AS emp_count \nFROM employees \nGROUP BY department_id;`,
    explanation: 'Groups records by department and calculates count per bucket.'
  },
  {
    id: 32,
    title: 'Get the highest salary in each department',
    difficulty: 'Medium',
    query: `SELECT department_id, MAX(salary) AS max_salary \nFROM employees \nGROUP BY department_id;`,
    explanation: 'Aggregates department groupings to locate the ceiling compensation.'
  },
  {
    id: 33,
    title: 'Find departments with more than 5 employees',
    difficulty: 'Medium',
    query: `SELECT department_id, COUNT(*) AS emp_count \nFROM employees \nGROUP BY department_id \nHAVING COUNT(*) > 5;`,
    explanation: 'Uses HAVING to filter grouped aggregated rows (WHERE cannot evaluate aggregates).'
  },
  {
    id: 34,
    title: 'Find duplicate emails in the Employee table',
    difficulty: 'Medium',
    query: `SELECT email \nFROM employees \nGROUP BY email \nHAVING COUNT(email) > 1;`,
    explanation: 'Identifies repeated email values across multiple row instances.'
  },
  {
    id: 35,
    title: 'Display duplicate records with their count',
    difficulty: 'Medium',
    query: `SELECT email, COUNT(*) AS duplicate_count \nFROM employees \nGROUP BY email \nHAVING COUNT(*) > 1 \nORDER BY duplicate_count DESC;`,
    explanation: 'Returns duplicate keys and their occurrence frequencies.'
  },
  {
    id: 36,
    title: 'Delete duplicate records from a table',
    difficulty: 'Medium',
    query: `DELETE FROM employees \nWHERE id NOT IN (\n  SELECT MIN(id) \n  FROM employees \n  GROUP BY email\n);`,
    explanation: 'Retains only the minimum ID row for each duplicate group.'
  },
  {
    id: 37,
    title: 'Find employees without managers',
    difficulty: 'Medium',
    query: `SELECT employee_id, first_name, job_title \nFROM employees \nWHERE manager_id IS NULL;`,
    explanation: 'Retrieves top-level executives and company leaders.'
  },
  {
    id: 38,
    title: 'Find employees joined in the last 3 months',
    difficulty: 'Medium',
    query: `SELECT * \nFROM employees \nWHERE hire_date >= CURRENT_DATE - INTERVAL '3 months';`,
    explanation: 'Calculates dynamic relative date intervals.'
  },
  {
    id: 39,
    title: 'Fetch the last 3 records in SQL',
    difficulty: 'Medium',
    query: `SELECT * FROM (\n  SELECT * FROM employees ORDER BY id DESC LIMIT 3\n) sub \nORDER BY id ASC;`,
    explanation: 'Grabs tail rows descending then flips back to ascending order.'
  },
  {
    id: 40,
    title: 'Fetch alternate rows (odd rows) from a table',
    difficulty: 'Medium',
    query: `WITH NumberedRows AS (\n  SELECT *, ROW_NUMBER() OVER (ORDER BY id) AS rn \n  FROM employees\n)\nSELECT * FROM NumberedRows WHERE rn % 2 = 1;`,
    explanation: 'Assigns sequential row numbers and filters using modulo 2.'
  },
  {
    id: 41,
    title: 'Fetch even rows from a table',
    difficulty: 'Medium',
    query: `WITH NumberedRows AS (\n  SELECT *, ROW_NUMBER() OVER (ORDER BY id) AS rn \n  FROM employees\n)\nSELECT * FROM NumberedRows WHERE rn % 2 = 0;`,
    explanation: 'Filters row index on remainder 0 when divided by 2.'
  },
  {
    id: 42,
    title: 'Find the second highest salary',
    difficulty: 'Medium',
    query: `SELECT MAX(salary) AS SecondHighestSalary \nFROM employees \nWHERE salary < (SELECT MAX(salary) FROM employees);`,
    explanation: 'Finds max salary strictly smaller than the absolute top salary.'
  },
  {
    id: 43,
    title: 'Find the Nth highest salary',
    difficulty: 'Medium',
    query: `SELECT DISTINCT salary \nFROM employees \nORDER BY salary DESC \nLIMIT 1 OFFSET 2; -- N=3 -> OFFSET N-1`,
    explanation: 'Sorts unique salaries descending and skips N-1 rows.'
  },
  {
    id: 44,
    title: 'Find the highest salary without using MAX()',
    difficulty: 'Medium',
    query: `SELECT DISTINCT salary \nFROM employees \nORDER BY salary DESC \nLIMIT 1;`,
    explanation: 'Orders descending and picks the top 1 tuple.'
  },
  {
    id: 45,
    title: 'Swap two column values',
    difficulty: 'Medium',
    query: `UPDATE salary_records \nSET col_a = col_b, col_b = col_a; \n-- Or in MySQL using multiple assignments`,
    explanation: 'Standard atomic variable swap across updated table records.'
  },
  {
    id: 46,
    title: 'Perform INNER JOIN between two tables',
    difficulty: 'Medium',
    query: `SELECT e.first_name, e.salary, d.department_name \nFROM employees e \nINNER JOIN departments d ON e.department_id = d.id;`,
    explanation: 'Returns rows where matching foreign-key pairs exist in both tables.'
  },
  {
    id: 47,
    title: 'Perform LEFT JOIN',
    difficulty: 'Medium',
    query: `SELECT e.first_name, d.department_name \nFROM employees e \nLEFT JOIN departments d ON e.department_id = d.id;`,
    explanation: 'Returns all employees even if department is unassigned/NULL.'
  },
  {
    id: 48,
    title: 'Perform RIGHT JOIN',
    difficulty: 'Medium',
    query: `SELECT e.first_name, d.department_name \nFROM employees e \nRIGHT JOIN departments d ON e.department_id = d.id;`,
    explanation: 'Returns all departments even if no employees are currently hired in them.'
  },
  {
    id: 49,
    title: 'Perform FULL OUTER JOIN',
    difficulty: 'Medium',
    query: `SELECT e.first_name, d.department_name \nFROM employees e \nFULL OUTER JOIN departments d ON e.department_id = d.id;`,
    explanation: 'Preserves non-matching rows from both left and right relations.'
  },
  {
    id: 50,
    title: 'Perform SELF JOIN',
    difficulty: 'Medium',
    query: `SELECT e.first_name AS employee, m.first_name AS manager \nFROM employees e \nLEFT JOIN employees m ON e.manager_id = m.employee_id;`,
    explanation: 'Joins the employee table back to itself to map hierarchical supervisor links.'
  },
  {
    id: 51,
    title: 'Fetch common records from two tables without JOIN',
    difficulty: 'Medium',
    query: `SELECT employee_id FROM table_a \nINTERSECT \nSELECT employee_id FROM table_b;`,
    explanation: 'Uses set operation INTERSECT to find intersection.'
  },
  {
    id: 52,
    title: 'Use UNION to combine results',
    difficulty: 'Medium',
    query: `SELECT city FROM customers \nUNION \nSELECT city FROM suppliers;`,
    explanation: 'Combines two result sets and removes duplicate rows.'
  },
  {
    id: 53,
    title: 'Use UNION ALL',
    difficulty: 'Medium',
    query: `SELECT city FROM customers \nUNION ALL \nSELECT city FROM suppliers;`,
    explanation: 'Combines result sets preserving all duplicate rows for faster execution.'
  },
  {
    id: 54,
    title: 'Find employees whose salary is above average',
    difficulty: 'Medium',
    query: `SELECT employee_id, first_name, salary \nFROM employees \nWHERE salary > (SELECT AVG(salary) FROM employees);`,
    explanation: 'Subquery calculates overall benchmark average salary.'
  },
  {
    id: 55,
    title: 'Find the department with the highest employee count',
    difficulty: 'Medium',
    query: `SELECT department_id, COUNT(*) AS cnt \nFROM employees \nGROUP BY department_id \nORDER BY cnt DESC \nLIMIT 1;`,
    explanation: 'Ranks department counts descending and returns the leader.'
  },
  {
    id: 56,
    title: 'Create a copy of a table',
    difficulty: 'Medium',
    query: `CREATE TABLE employees_backup AS \nSELECT * FROM employees;`,
    explanation: 'Clones table schema and duplicates all rows into backup table.'
  },
  {
    id: 57,
    title: 'Copy only structure (not data)',
    difficulty: 'Medium',
    query: `CREATE TABLE employees_skeleton AS \nSELECT * FROM employees WHERE 1 = 0;`,
    explanation: 'Fails predicate WHERE 1=0 to replicate column definitions without rows.'
  },
  {
    id: 58,
    title: 'Insert data from one table to another',
    difficulty: 'Medium',
    query: `INSERT INTO archive_employees \nSELECT * FROM employees \nWHERE status = 'Inactive';`,
    explanation: 'Migrates filtered rows directly from source table to destination.'
  },
  {
    id: 59,
    title: 'Update records based on a condition',
    difficulty: 'Medium',
    query: `UPDATE employees \nSET salary = salary * 1.10 \nWHERE department_id = 20;`,
    explanation: 'Increases salary by 10% specifically for department 20.'
  },
  {
    id: 60,
    title: 'Delete records based on a condition',
    difficulty: 'Medium',
    query: `DELETE FROM logs \nWHERE log_date < CURRENT_DATE - INTERVAL '30 days';`,
    explanation: 'Removes aged logging records older than 30 days.'
  },
  {
    id: 61,
    title: 'Find employees with names containing \'an\'',
    difficulty: 'Medium',
    query: `SELECT first_name \nFROM employees \nWHERE LOWER(first_name) LIKE '%an%';`,
    explanation: 'Locates arbitrary substring "an" surrounded by % wildcards.'
  },
  {
    id: 62,
    title: 'Find employees whose names start with A and end with N',
    difficulty: 'Medium',
    query: `SELECT first_name \nFROM employees \nWHERE first_name LIKE 'A%n';`,
    explanation: 'Combines prefix anchor "A" and suffix anchor "n".'
  },
  {
    id: 63,
    title: 'Use CASE statement for conditional logic',
    difficulty: 'Medium',
    query: `SELECT first_name, salary, \n  CASE \n    WHEN salary >= 100000 THEN 'High' \n    WHEN salary >= 50000 THEN 'Medium' \n    ELSE 'Low' \n  END AS salary_tier \nFROM employees;`,
    explanation: 'Implements conditional IF-THEN-ELSE branch evaluations in SQL projections.'
  },
  {
    id: 64,
    title: 'Find employees hired in a specific year',
    difficulty: 'Medium',
    query: `SELECT * \nFROM employees \nWHERE EXTRACT(YEAR FROM hire_date) = 2024;`,
    explanation: 'Extracts year integer from date/timestamp field.'
  },
  {
    id: 65,
    title: 'Calculate age from date of birth',
    difficulty: 'Medium',
    query: `SELECT first_name, \n  DATE_PART('year', AGE(CURRENT_DATE, dob)) AS age \nFROM users;`,
    explanation: 'Computes elapsed calendar years between birth date and current day.'
  },
  {
    id: 66,
    title: 'Get the day, month, and year from a date',
    difficulty: 'Medium',
    query: `SELECT \n  EXTRACT(DAY FROM hire_date) AS hire_day,\n  EXTRACT(MONTH FROM hire_date) AS hire_month,\n  EXTRACT(YEAR FROM hire_date) AS hire_year\nFROM employees;`,
    explanation: 'Decomposes date into constituent numeric date parts.'
  },
  {
    id: 67,
    title: 'Find records from the last 7 days',
    difficulty: 'Medium',
    query: `SELECT * \nFROM orders \nWHERE order_date >= CURRENT_DATE - INTERVAL '7 days';`,
    explanation: 'Filters recent temporal activity within a trailing week window.'
  },
  {
    id: 68,
    title: 'Add a new column to a table',
    difficulty: 'Medium',
    query: `ALTER TABLE employees \nADD COLUMN is_active BOOLEAN DEFAULT TRUE;`,
    explanation: 'DDL statement altering schema definition to append a new column.'
  },
  {
    id: 69,
    title: 'Drop a column from a table',
    difficulty: 'Medium',
    query: `ALTER TABLE employees \nDROP COLUMN legacy_field;`,
    explanation: 'Removes attribute column from table schema.'
  },
  {
    id: 70,
    title: 'Rename a column',
    difficulty: 'Medium',
    query: `ALTER TABLE employees \nRENAME COLUMN dob TO date_of_birth;`,
    explanation: 'Updates column identifier name while preserving contents.'
  },

  // 71 to 110: Hard
  {
    id: 71,
    title: 'Use ROW_NUMBER() to rank employees by salary',
    difficulty: 'Hard',
    query: `SELECT first_name, salary, \n  ROW_NUMBER() OVER (ORDER BY salary DESC) AS row_num \nFROM employees;`,
    explanation: 'Assigns a unique strictly sequential integer starting from 1 with no ties.'
  },
  {
    id: 72,
    title: 'Use RANK() function',
    difficulty: 'Hard',
    query: `SELECT first_name, salary, \n  RANK() OVER (ORDER BY salary DESC) AS salary_rank \nFROM employees;`,
    explanation: 'Assigns identical ranks for tied values and skips subsequent ranks (e.g., 1, 2, 2, 4).'
  },
  {
    id: 73,
    title: 'Use DENSE_RANK() function',
    difficulty: 'Hard',
    query: `SELECT first_name, salary, \n  DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rank \nFROM employees;`,
    explanation: 'Assigns same rank to ties without skipping subsequent integers (e.g., 1, 2, 2, 3).'
  },
  {
    id: 74,
    title: 'Find the top 3 salaries in each department',
    difficulty: 'Hard',
    query: `WITH RankedSalaries AS (\n  SELECT department_id, first_name, salary,\n    DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk\n  FROM employees\n)\nSELECT department_id, first_name, salary \nFROM RankedSalaries \nWHERE rnk <= 3;`,
    explanation: 'Partitions dense ranking by department and filters top 3 compensation ranks.'
  },
  {
    id: 75,
    title: 'Use PARTITION BY in window functions',
    difficulty: 'Hard',
    query: `SELECT first_name, department_id, salary,\n  AVG(salary) OVER (PARTITION BY department_id) AS dept_avg_salary\nFROM employees;`,
    explanation: 'Computes department aggregate inline without collapsing row cardinality.'
  },
  {
    id: 76,
    title: 'Calculate running total of salaries',
    difficulty: 'Hard',
    query: `SELECT employee_id, salary, \n  SUM(salary) OVER (ORDER BY employee_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total \nFROM employees;`,
    explanation: 'Cumulative running summation over ordered window frame.'
  },
  {
    id: 77,
    title: 'Find the difference between current and previous row',
    difficulty: 'Hard',
    query: `SELECT transaction_date, amount, \n  amount - LAG(amount, 1, 0) OVER (ORDER BY transaction_date) AS diff_from_prev \nFROM transactions;`,
    explanation: 'Uses LAG() window function to access predecessor row value.'
  },
  {
    id: 78,
    title: 'Use LEAD() to get the next row value',
    difficulty: 'Hard',
    query: `SELECT order_id, order_date, \n  LEAD(order_date) OVER (ORDER BY order_date) AS next_order_date \nFROM orders;`,
    explanation: 'Peeks ahead at upcoming row value in the ordered partition.'
  },
  {
    id: 79,
    title: 'Find employees earning more than their manager',
    difficulty: 'Hard',
    query: `SELECT e.first_name AS employee, e.salary, m.first_name AS manager, m.salary AS manager_salary \nFROM employees e \nJOIN employees m ON e.manager_id = m.employee_id \nWHERE e.salary > m.salary;`,
    explanation: 'Self-join comparing subordinate salary against manager salary.'
  },
  {
    id: 80,
    title: 'Find employees with the same salary',
    difficulty: 'Hard',
    query: `SELECT salary, ARRAY_AGG(first_name) AS employee_names, COUNT(*) AS count \nFROM employees \nGROUP BY salary \nHAVING COUNT(*) > 1;`,
    explanation: 'Groups identical compensation figures with aggregated candidate names.'
  },
  {
    id: 81,
    title: 'Use CTE (Common Table Expression)',
    difficulty: 'Hard',
    query: `WITH HighEarners AS (\n  SELECT * FROM employees WHERE salary > 90000\n)\nSELECT department_id, COUNT(*) \nFROM HighEarners \nGROUP BY department_id;`,
    explanation: 'Defines a modular, readable temporary named result set with WITH clause.'
  },
  {
    id: 82,
    title: 'Use recursive CTE to show employee hierarchy',
    difficulty: 'Hard',
    query: `WITH RECURSIVE OrgChart AS (\n  SELECT employee_id, first_name, manager_id, 1 AS depth \n  FROM employees WHERE manager_id IS NULL\n  UNION ALL\n  SELECT e.employee_id, e.first_name, e.manager_id, o.depth + 1 \n  FROM employees e \n  JOIN OrgChart o ON e.manager_id = o.employee_id\n)\nSELECT * FROM OrgChart ORDER BY depth, employee_id;`,
    explanation: 'Traverses tree hierarchy recursively calculating organization depth level.'
  },
  {
    id: 83,
    title: 'Pivot data (rows to columns)',
    difficulty: 'Hard',
    query: `SELECT year,\n  SUM(CASE WHEN quarter = 'Q1' THEN sales ELSE 0 END) AS Q1_sales,\n  SUM(CASE WHEN quarter = 'Q2' THEN sales ELSE 0 END) AS Q2_sales,\n  SUM(CASE WHEN quarter = 'Q3' THEN sales ELSE 0 END) AS Q3_sales,\n  SUM(CASE WHEN quarter = 'Q4' THEN sales ELSE 0 END) AS Q4_sales\nFROM quarterly_sales \nGROUP BY year;`,
    explanation: 'Transforms discrete categorical row values into dedicated columns.'
  },
  {
    id: 84,
    title: 'Unpivot data (columns to rows)',
    difficulty: 'Hard',
    query: `SELECT product_id, 'Q1' AS quarter, q1_revenue AS revenue FROM sales_matrix\nUNION ALL\nSELECT product_id, 'Q2' AS quarter, q2_revenue AS revenue FROM sales_matrix\nUNION ALL\nSELECT product_id, 'Q3' AS quarter, q3_revenue AS revenue FROM sales_matrix\nUNION ALL\nSELECT product_id, 'Q4' AS quarter, q4_revenue AS revenue FROM sales_matrix;`,
    explanation: 'Normalizes flattened wide table back into relational rows.'
  },
  {
    id: 85,
    title: 'Find employees with salary greater than all in HR department',
    difficulty: 'Hard',
    query: `SELECT * FROM employees \nWHERE salary > ALL (\n  SELECT salary FROM employees WHERE department_id = (SELECT id FROM departments WHERE name = 'HR')\n);`,
    explanation: 'Evaluates > ALL condition requiring salary to exceed every element in the subquery set.'
  },
  {
    id: 86,
    title: 'Find employees with salary greater than any in HR department',
    difficulty: 'Hard',
    query: `SELECT * FROM employees \nWHERE salary > ANY (\n  SELECT salary FROM employees WHERE department_id = (SELECT id FROM departments WHERE name = 'HR')\n);`,
    explanation: 'Evaluates > ANY condition requiring salary to exceed at least one element.'
  },
  {
    id: 87,
    title: 'Use EXISTS clause',
    difficulty: 'Hard',
    query: `SELECT d.department_name \nFROM departments d \nWHERE EXISTS (\n  SELECT 1 FROM employees e WHERE e.department_id = d.id\n);`,
    explanation: 'Short-circuits boolean check returning true as soon as first matching row is found.'
  },
  {
    id: 88,
    title: 'Find departments with no employees',
    difficulty: 'Hard',
    query: `SELECT d.id, d.department_name \nFROM departments d \nLEFT JOIN employees e ON d.id = e.department_id \nWHERE e.employee_id IS NULL;`,
    explanation: 'Uses anti-join pattern finding outer joined NULL occurrences.'
  },
  {
    id: 89,
    title: 'Find the median salary',
    difficulty: 'Hard',
    query: `SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary) AS median_salary \nFROM employees;`,
    explanation: 'Calculates the 50th percentile continuous median.'
  },
  {
    id: 90,
    title: 'Find the mode (most frequent value)',
    difficulty: 'Hard',
    query: `SELECT salary, COUNT(*) AS frequency \nFROM employees \nGROUP BY salary \nORDER BY frequency DESC \nLIMIT 1;`,
    explanation: 'Groups by value and retrieves the mode with highest frequency.'
  },
  {
    id: 91,
    title: 'Calculate cumulative percentage',
    difficulty: 'Hard',
    query: `SELECT employee_id, salary, \n  ROUND(\n    SUM(salary) OVER (ORDER BY salary) * 100.0 / SUM(salary) OVER (), \n    2\n  ) AS cumulative_pct \nFROM employees;`,
    explanation: 'Divides running total by whole table total inside window calculation.'
  },
  {
    id: 92,
    title: 'Find gaps in sequential numbers',
    difficulty: 'Hard',
    query: `SELECT cur.id + 1 AS gap_start, nxt.id - 1 AS gap_end \nFROM sequence_table cur \nJOIN sequence_table nxt ON cur.id < nxt.id \nGROUP BY cur.id \nHAVING MIN(nxt.id) - cur.id > 1;`,
    explanation: 'Finds missing integer IDs between consecutive existing IDs.'
  },
  {
    id: 93,
    title: 'Create a dense sequence of numbers',
    difficulty: 'Hard',
    query: `SELECT generate_series(1, 100) AS seq_id; \n-- Or in standard SQL with recursive CTE`,
    explanation: 'Generates arithmetic sequence without physical underlying table rows.'
  },
  {
    id: 94,
    title: 'Find consecutive login dates',
    difficulty: 'Hard',
    query: `WITH DistinctLogins AS (\n  SELECT DISTINCT user_id, login_date FROM user_logins\n),\nGroupedLogins AS (\n  SELECT user_id, login_date, \n    login_date - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) * INTERVAL '1 day') AS grp \n  FROM DistinctLogins\n)\nSELECT user_id, MIN(login_date) AS streak_start, MAX(login_date) AS streak_end, COUNT(*) AS streak_days \nFROM GroupedLogins \nGROUP BY user_id, grp \nHAVING COUNT(*) >= 3;`,
    explanation: 'Solves classic Gaps and Islands problem by offsetting date with row_number.'
  },
  {
    id: 95,
    title: 'Calculate moving average',
    difficulty: 'Hard',
    query: `SELECT transaction_date, revenue, \n  ROUND(AVG(revenue) OVER (\n    ORDER BY transaction_date \n    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n  ), 2) AS moving_avg_7d \nFROM daily_metrics;`,
    explanation: 'Calculates rolling 7-day smoothed moving average.'
  },
  {
    id: 96,
    title: 'Find year-over-year growth',
    difficulty: 'Hard',
    query: `WITH AnnualSales AS (\n  SELECT EXTRACT(YEAR FROM order_date) AS yr, SUM(amount) AS total_sales \n  FROM orders GROUP BY 1\n)\nSELECT yr, total_sales, \n  LAG(total_sales) OVER (ORDER BY yr) AS prev_yr_sales,\n  ROUND((total_sales - LAG(total_sales) OVER (ORDER BY yr)) * 100.0 / LAG(total_sales) OVER (ORDER BY yr), 2) AS yoy_pct\nFROM AnnualSales;`,
    explanation: 'Compares current period total against previous year lagged figure.'
  },
  {
    id: 97,
    title: 'Implement full-text search',
    difficulty: 'Hard',
    query: `SELECT title, description \nFROM job_posts \nWHERE to_tsvector('english', title || ' ' || description) @@ to_tsquery('english', 'sql & python');`,
    explanation: 'Performs tokenized, stemmed natural language vector query matching.'
  },
  {
    id: 98,
    title: 'Find the longest streak of consecutive events',
    difficulty: 'Hard',
    query: `WITH Streaks AS (\n  SELECT user_id, event_date, \n    event_date - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_date) * INTERVAL '1 day') AS grp\n  FROM user_events\n)\nSELECT user_id, COUNT(*) AS longest_streak \nFROM Streaks \nGROUP BY user_id, grp \nORDER BY longest_streak DESC LIMIT 1;`,
    explanation: 'Ranks and returns the maximum island length across all participants.'
  },
  {
    id: 99,
    title: 'Implement pagination efficiently',
    difficulty: 'Hard',
    query: `SELECT * FROM items \nWHERE id > 10500 \nORDER BY id ASC \nLIMIT 20; \n-- Keysets cursor pagination (avoids slow OFFSET scans)`,
    explanation: 'Uses keyset cursor pagination to deliver constant O(1) page access.'
  },
  {
    id: 100,
    title: 'Find overlapping date ranges',
    difficulty: 'Hard',
    query: `SELECT a.booking_id AS b1, b.booking_id AS b2 \nFROM room_bookings a \nJOIN room_bookings b ON a.room_id = b.room_id AND a.booking_id < b.booking_id \nWHERE a.start_date < b.end_date AND a.end_date > b.start_date;`,
    explanation: 'Detects schedule collisions where start_date < other.end_date AND end_date > other.start_date.'
  },
  {
    id: 101,
    title: 'Find the top performing employee in each department',
    difficulty: 'Hard',
    query: `SELECT department_id, first_name, performance_score \nFROM (\n  SELECT department_id, first_name, performance_score,\n    ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY performance_score DESC) as rn\n  FROM employees\n) ranked \nWHERE rn = 1;`,
    explanation: 'Picks the number 1 ranked contributor within each departmental partition.'
  },
  {
    id: 102,
    title: 'Calculate retention rate',
    difficulty: 'Hard',
    query: `WITH Cohort AS (\n  SELECT user_id, DATE_TRUNC('month', signup_date) AS cohort_month FROM users\n),\nActiveUsers AS (\n  SELECT DISTINCT user_id, DATE_TRUNC('month', activity_date) AS activity_month FROM activity\n)\nSELECT c.cohort_month, a.activity_month, \n  COUNT(DISTINCT a.user_id) * 1.0 / COUNT(DISTINCT c.user_id) AS retention_rate\nFROM Cohort c\nLEFT JOIN ActiveUsers a ON c.user_id = a.user_id\nGROUP BY 1, 2;`,
    explanation: 'Measures percentage of cohorts returning across subsequent months.'
  },
  {
    id: 103,
    title: 'Transpose rows into comma-separated values',
    difficulty: 'Hard',
    query: `SELECT department_id, \n  STRING_AGG(first_name, ', ' ORDER BY first_name) AS employee_list \nFROM employees \nGROUP BY department_id; \n-- In MySQL: GROUP_CONCAT(first_name SEPARATOR ', ')`,
    explanation: 'Concatenates multiple row strings into a single delimited record.'
  },
  {
    id: 104,
    title: 'Find customers who purchased both Product A and Product B',
    difficulty: 'Hard',
    query: `SELECT customer_id \nFROM orders \nWHERE product_id IN ('ProductA', 'ProductB') \nGROUP BY customer_id \nHAVING COUNT(DISTINCT product_id) = 2;`,
    explanation: 'Uses relational division to match customers purchasing both exact products.'
  },
  {
    id: 105,
    title: 'Calculate percentile rank',
    difficulty: 'Hard',
    query: `SELECT employee_id, salary, \n  ROUND(PERCENT_RANK() OVER (ORDER BY salary)::numeric, 4) AS pct_rank \nFROM employees;`,
    explanation: 'Computes relative rank of row: (rank - 1) / (total_rows - 1).'
  },
  {
    id: 106,
    title: 'Find the first and last record in each group',
    difficulty: 'Hard',
    query: `SELECT department_id, \n  FIRST_VALUE(first_name) OVER (PARTITION BY department_id ORDER BY hire_date) AS earliest_hire,\n  LAST_VALUE(first_name) OVER (\n    PARTITION BY department_id ORDER BY hire_date\n    ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\n  ) AS latest_hire\nFROM employees;`,
    explanation: 'Applies FIRST_VALUE and LAST_VALUE with unbounded window frame bounds.'
  },
  {
    id: 107,
    title: 'Implement a cross join',
    difficulty: 'Hard',
    query: `SELECT s.size_name, c.color_name \nFROM sizes s \nCROSS JOIN colors c;`,
    explanation: 'Produces Cartesian product of all combinations between two sets.'
  },
  {
    id: 108,
    title: 'Find employees with maximum experience in each department',
    difficulty: 'Hard',
    query: `WITH RankedExp AS (\n  SELECT department_id, first_name, hire_date, \n    DENSE_RANK() OVER (PARTITION BY department_id ORDER BY hire_date ASC) as rnk\n  FROM employees\n)\nSELECT department_id, first_name, hire_date \nFROM RankedExp WHERE rnk = 1;`,
    explanation: 'Earliest hire date per department indicates maximum company tenure.'
  },
  {
    id: 109,
    title: 'Calculate the difference between max and min salary per department',
    difficulty: 'Hard',
    query: `SELECT department_id, \n  MAX(salary) AS max_sal, \n  MIN(salary) AS min_sal, \n  MAX(salary) - MIN(salary) AS salary_spread \nFROM employees \nGROUP BY department_id;`,
    explanation: 'Measures wage variance spread across each department.'
  },
  {
    id: 110,
    title: 'Find all employees who report to the same manager',
    difficulty: 'Hard',
    query: `SELECT manager_id, \n  STRING_AGG(first_name, ', ') AS team_members, \n  COUNT(*) AS team_size \nFROM employees \nWHERE manager_id IS NOT NULL \nGROUP BY manager_id \nHAVING COUNT(*) > 1;`,
    explanation: 'Groups subordinates sharing the same direct supervisor.'
  }
];
