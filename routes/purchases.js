const express = require('express');
const { poolPromise } = require('../config/database');
const { validatePurchase } = require('../middleware/validation');

const router = express.Router();

// POST create a new purchase
router.post('/', validatePurchase, async (req, res) => {
  try {
    const { 
      showId, 
      ticketQuantity, 
      customerEmail, 
      customerName,
      totalAmount,
      creditCard 
    } = req.body;
    
    const pool = await poolPromise;
    
    const result = await pool.request()
      .input('showId', showId)
      .input('ticketQuantity', ticketQuantity)
      .input('customerEmail', customerEmail)
      .input('customerName', customerName)
      .input('totalAmount', totalAmount)
      .input('creditCard', creditCard)
      .input('purchaseDate', new Date())
      .query(`
        INSERT INTO Purchases 
          (ShowId, TicketQuantity, CustomerEmail, CustomerName, TotalAmount, CreditCard, PurchaseDate)
        OUTPUT INSERTED.*
        VALUES 
          (@showId, @ticketQuantity, @customerEmail, @customerName, @totalAmount, @creditCard, @purchaseDate)
      `);

    // Status 201 for created resource
    res.status(201).json({
      message: 'Purchase created successfully',
      purchase: result.recordset[0]
    });
    
  } catch (err) {
    console.error('Error creating purchase:', err);
  }
});

module.exports = router;