-- Write your query below
SELECT sp.name
FROM sales_person sp
WHERE NOT EXISTS (
    SELECT 1
    FROM orders o
    JOIN company c ON c.com_id = o.com_id
    WHERE o.sales_id = sp.sales_id
      AND c.name = 'CRIMSON'
);