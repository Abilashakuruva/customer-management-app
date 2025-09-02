const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // JSON body parse cheyadaniki

// ====== DATABASE CONNECTION ======
const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log("✅ Connected to SQLite database.");
});

// ====== CREATE TABLES ======
db.run(
  `CREATE TABLE IF NOT EXISTS Customers(
        Customer_Id INTEGER PRIMARY KEY AUTOINCREMENT,
        FirstName TEXT NOT NULL,
        LastName TEXT NOT NULL,
        Phone_Number TEXT NOT NULL UNIQUE
    )`,
  (err) => {
    if (err) console.error(err);
    else console.log("✅ Customers table created successfully");
  }
);

db.run(
  `CREATE TABLE IF NOT EXISTS Addresses(
        Id INTEGER PRIMARY KEY AUTOINCREMENT,
        Customer_Id INTEGER,
        Address_details TEXT NOT NULL,
        City TEXT NOT NULL,
        State TEXT NOT NULL,
        Pin_code TEXT NOT NULL,
        FOREIGN KEY(Customer_Id) REFERENCES Customers(Customer_Id) ON DELETE CASCADE
    )`,
  (err) => {
    if (err) console.error(err);
    else console.log("✅ Addresses table created successfully");
  }
);

// ====== ROUTES ======

// GET all customers with addresses
app.get("/customers", (req, res) => {
  const { search } = req.query;

  let sql = `
    SELECT c.Customer_Id, c.FirstName, c.LastName, c.Phone_Number,
           a.Address_details, a.City, a.State, a.Pin_code
    FROM Customers c
    LEFT JOIN Addresses a ON c.Customer_Id = a.Customer_Id
  `;
  let params = [];

  if (search) {
    sql += ` WHERE 
              c.Customer_Id LIKE ? OR
              a.Address_details LIKE ? OR
              a.City LIKE ? OR
              a.State LIKE ? OR
              a.Pin_code LIKE ?`;
    params = Array(5).fill(`%${search}%`);
    console.log(params)
  }

  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET single customer by id
app.get("/customers/:id", (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT c.Customer_Id, c.FirstName, c.LastName, c.Phone_Number,
           a.Address_details, a.City, a.State, a.Pin_code
    FROM Customers c
    LEFT JOIN Addresses a ON c.Customer_Id = a.Customer_Id
    WHERE c.Customer_Id = ?
  `;
  db.get(sql, [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// POST add new customer + address
app.post("/customers", (req, res) => {
  const {
    FirstName,
    LastName,
    Phone_Number,
    Address_details,
    City,
    State,
    Pin_code,
  } = req.body;

  // First check if customer exists by Phone_Number
  db.get("SELECT Customer_Id FROM customers WHERE Phone_Number = ?", [Phone_Number], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });

    if (row) {
      // Customer exists → use old customerId
      const customerId = row.Customer_Id;

      db.run(
        `INSERT INTO Addresses (Customer_Id, Address_details, City, State, Pin_code) VALUES (?, ?, ?, ?, ?)`,
        [customerId, Address_details, City, State, Pin_code],
        (err2) => {
          if (err2) return res.status(500).json({ error: err2.message });
          res.json({ message: "✅ Customer added successfully" });
        }
      );
    }else{ //New Cust

  db.run(
    `INSERT INTO Customers (FirstName, LastName, Phone_Number) VALUES (?, ?, ?)`,
    [FirstName, LastName, Phone_Number],
    function (err3) {
      if (err3) return res.status(500).json({ error: err.message });

      // const customerId = this.lastID; // auto generated id
      const newId = this.lastID;
          db.run(
            `INSERT INTO addresses (Customer_Id, Address_details, City, State, Pin_code) VALUES (?,?,?,?,?)`,
            [newId, Address_details, City, State, Pin_code],
            function (err4) {
              if (err4) return res.status(500).json({ error: err4.message });
              res.json({ Customer_Id: newId, message: "New customer created with address" });
            }
          );
        }
      );
    }
  });

      
  
});

// PUT update customer basic info
app.put("/customers/:id", (req, res) => {
  const { id } = req.params;
  const { FirstName, LastName, Phone_Number } = req.body;

  db.run(
    `UPDATE Customers SET FirstName = ?, LastName = ?, Phone_Number = ? WHERE Customer_Id = ?`,
    [FirstName, LastName, Phone_Number, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "✅ Customer updated successfully" });
    }
  );
});

// PUT update customer address
app.put("/customers/:id/address", (req, res) => {
  const { id } = req.params;
  const { Address_details, City, State, Pin_code } = req.body;

  db.run(
    `UPDATE Addresses SET Address_details = ?, City = ?, State = ?, Pin_code = ? WHERE Customer_Id = ?`,
    [Address_details, City, State, Pin_code, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "✅ Address updated successfully" });
    }
  );
});

// DELETE customer (and cascade address)
app.delete("/customers/:id", (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM Customers WHERE Customer_Id = ?`, [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "🗑️ Customer deleted successfully" });
  });
});

// Root test route
app.get("/", (req, res) => {
  res.send("<h1>Welcome to Customer Management App</h1>");
});

// ====== SERVER START ======
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

app.use('/',(req,res)=>{
    res.send("<h1>Welcome to customer management app")
})