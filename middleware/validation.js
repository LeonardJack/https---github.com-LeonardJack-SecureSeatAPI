const validatePurchase = (req, res, next) => {
  const { 
    eventId, 
    ticketQuantity, 
    customerEmail, 
    customerName,
    totalAmount,
    creditCard 
  } = req.body;
  
  const errors = [];
  
  if (!eventId || isNaN(eventId)) errors.push('Valid eventId is required');
  if (!ticketQuantity || ticketQuantity < 1) errors.push('Valid ticketQuantity is required');
  if (!customerEmail || !/\S+@\S+\.\S+/.test(customerEmail)) errors.push('Valid customerEmail is required');
  if (!customerName || customerName.trim().length < 2) errors.push('Valid customerName is required');
  if (!totalAmount || isNaN(totalAmount) || totalAmount <= 0) errors.push('Valid totalAmount is required');
  if (!creditCard || !/^\d{4}$/.test(creditCard)) errors.push('Valid creditCard (Last 4 digits) is required');
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  
  next();
};

module.exports = { validatePurchase };