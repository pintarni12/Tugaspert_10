import mysql from "mysql2";

export const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crud_toko"
});

conn.connect(err => {
    if (err) {
        console.error("❌ Failed to connect database:", err);
    } else {
        console.log("✅ Database connected");
    }
});
