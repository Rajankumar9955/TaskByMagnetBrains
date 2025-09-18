const paypal = require('paypal-rest-sdk');
const Order = require('../models/payment'); 

const { PAYPAL_MODE, PAYPAL_CLIENT_KEY, PAYPAL_SECRET_KEY } = process.env;

paypal.configure({
  mode: PAYPAL_MODE, 
  client_id: PAYPAL_CLIENT_KEY,
  client_secret: PAYPAL_SECRET_KEY
});

const renderBuyPage = async (req, res) => {
  try {
    res.render('index');
  } catch (error) {
    console.log("Render Error:", error.message);
  }
};

const payProduct = async (req, res) => {
  try {
    const { name, email, address, items } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ message: "Cart is empty!" });
    }

   
    const totalAmount = items.reduce((acc, item) => {
      return acc + parseFloat(item.price) * parseInt(item.qnty);
    }, 0).toFixed(2);

    
    const paypalItems = items.map(item => ({
      name: item.productname,
      price: parseFloat(item.price).toFixed(2),
      currency: "USD",
      quantity: parseInt(item.qnty)
    }));

    const create_payment_json = {
      intent: "sale",
      payer: { payment_method: "paypal" },
      redirect_urls: {
        return_url: "http://localhost:8000/payment/success",
        cancel_url: "http://localhost:8000/payment/cancel"
      },
      transactions: [{
        item_list: { items: paypalItems },
        amount: {
          currency: "USD",
          total: totalAmount
        },
        description: "Order Payment"
      }]
    };

  
    paypal.payment.create(create_payment_json, async (error, payment) => {
      if (error) {
        console.error("PayPal Create Error:", error);
        return res.status(500).json({ message: "Payment creation failed" });
      }

     
      const newOrder = new Order({
        items,
        amount: parseInt(totalAmount),
        status: "pending",
        paymentId: payment.id,
        customerName: name,
        customerEmail: email,
        customerAddress: address
      });

      await newOrder.save();

      const approvalUrl = payment.links.find(link => link.rel === 'approval_url');
      if (approvalUrl) {
        return res.json({ url: approvalUrl.href });
      } else {
        return res.status(500).json({ message: "Approval URL not found" });
      }
    });

  } catch (error) {
    console.error("Server Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

const successPage = async (req, res) => {
  try {
    const payerId = req.query.PayerID;
    const paymentId = req.query.paymentId;

    const execute_payment_json = {
      payer_id: payerId
    };

    paypal.payment.execute(paymentId, execute_payment_json, async (error, payment) => {
      if (error) {
        console.error("Execute Error:", error.response);
        return res.redirect("http://localhost:5174/fail"); 
      }

  
      const updatedOrder = await Order.findOneAndUpdate(
        { paymentId },
        { status: "success" },
        { new: true }
      );

      if (!updatedOrder) {
        console.warn("Order not found for paymentId:", paymentId);
        return res.redirect("http://localhost:5174/fail");
      }

      console.log("Order completed:", updatedOrder._id);
      res.redirect("http://localhost:5174/success");
    });

  } catch (error) {
    console.error("Success Page Error:", error.message);
    res.redirect("http://localhost:5174/fail");
  }
};


const cancelPage = async (req, res) => {
  try {
    res.render('cancel'); 
  } catch (error) {
    console.log("Cancel Page Error:", error.message);
  }
};

module.exports = {
  renderBuyPage,
  payProduct,
  successPage,
  cancelPage
};