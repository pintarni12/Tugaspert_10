import express from "express";
import { conn } from "../db.js";
import { validateItemData } from "../middleware/validateItemData.js";

const router = express.Router();

// CREATE
router.post("/", validateItemData, (req, res) => {
    const sql = "INSERT INTO items (name, qty_stock, price) VALUES (?, ?, ?)";
    const values = [req.body.name, req.body.qty_stock, req.body.price];

    conn.query(sql, values, (err, result) => {
        if (err) return res.status(500).json({ status: 500, error: err.sqlMessage });

        res.status(201).json({
            status: 201,
            error: null,
            response: "Item berhasil ditambahkan",
            id: result.insertId
        });
    });
});

// READ ALL
router.get("/", (req, res) => {
    const sql = "SELECT * FROM items";

    conn.query(sql, (err, result) => {
        if (err) return res.status(500).json({ status: 500, error: err.sqlMessage });

        res.json({ status: 200, error: null, response: result });
    });
});

// READ ONE
router.get("/:id", (req, res) => {
    const sql = "SELECT * FROM items WHERE id = ?";

    conn.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ status: 500, error: err.sqlMessage });

        if (result.length === 0) {
            return res.status(404).json({ status: 404, error: "Item not found" });
        }

        res.json({ status: 200, error: null, response: result[0] });
    });
});

// UPDATE
router.put("/:id", validateItemData, (req, res) => {
    const sql = "UPDATE items SET name = ?, qty_stock = ?, price = ? WHERE id = ?";
    const values = [req.body.name, req.body.qty_stock, req.body.price, req.params.id];

    conn.query(sql, values, (err, result) => {
        if (err) return res.status(500).json({ status: 500, error: err.sqlMessage });

        if (result.affectedRows === 0) {
            return res.status(404).json({ status: 404, error: "Item not found" });
        }

        res.json({ status: 200, error: null, response: "Item berhasil diupdate" });
    });
});

// DELETE
router.delete("/:id", (req, res) => {
    const sql = "DELETE FROM items WHERE id = ?";

    conn.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ status: 500, error: err.sqlMessage });

        if (result.affectedRows === 0) {
            return res.status(404).json({ status: 404, error: "Item not found" });
        }

        res.json({ status: 200, error: null, response: "Item berhasil dihapus" });
    });
});

export default router;
