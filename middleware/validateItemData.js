export const validateItemData = (req, res, next) => {
    const { qty_stock, price, name } = req.body;

    // Wajib ada semua
    if (!name || qty_stock === undefined || price === undefined) {
        return res.status(400).json({
            status: 400,
            error: "Missing required fields: name, qty_stock, or price.",
            response: null
        });
    }

    // Parsing integer
    const stockInt = parseInt(qty_stock, 10);
    const priceInt = parseInt(price, 10);

    if (isNaN(stockInt) || isNaN(priceInt)) {
        return res.status(400).json({
            status: 400,
            error: "qty_stock and price must be valid integers.",
            response: null
        });
    }

    // qty_stock >= 0
    if (stockInt < 0) {
        return res.status(400).json({
            status: 400,
            error: "qty_stock cannot be negative.",
            response: null
        });
    }

    // price >= 1000
    if (priceInt < 1000) {
        return res.status(400).json({
            status: 400,
            error: "price must be at least 1000.",
            response: null
        });
    }

    // Update data di body
    req.body.qty_stock = stockInt;
    req.body.price = priceInt;

    next();
};
