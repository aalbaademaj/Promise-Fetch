const verifyCustomer = (customerId) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!customerId) {
        return reject(new Error('Missing customer ID!'));
      } else {
        resolve({ id: customerId, name: 'Alex' });
      }
    }, 600);
  });

const checkStock = (items) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const filteredItems = items.filter((item) => item.inStock);
      if (filteredItems.length === 0) {
        return reject(new Error('All items out of stock.'));
      } else {
        resolve(filteredItems);
      }
    }, 800);
  });

const processPayment = (total) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (total > 500) return reject(new Error('Insufficient funds'));
      return resolve({ receiptId: 'REC-992', paid: total });
    }, 500);
  });

const placeOrder = async (customerId, cartItems) => {
  try {
    const [customer, validItems] = await Promise.all([
      verifyCustomer(customerId),
      checkStock(cartItems),
    ]);

    const total = validItems.reduce((sum, item) => sum + item.price, 0);
    const receipt = await processPayment(total);
    return { customer: customer.name, receipt };
  } catch (error) {
    console.error('Order failed: ', error.message);
    return null;
  } finally {
    console.log('Order session closed');
  }
};

const registerUser = 
