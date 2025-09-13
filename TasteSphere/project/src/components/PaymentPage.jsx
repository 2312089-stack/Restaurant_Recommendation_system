import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Smartphone, Mail, AlertCircle } from 'lucide-react';

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedItem = location.state?.item;
  const selectedAddressId = location.state?.selectedAddress;
  const addresses = location.state?.addresses;
  const orderTotal = location.state?.orderTotal;

  const [paymentMethod, setPaymentMethod] = useState('');
  const [showUpiOptions, setShowUpiOptions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [newUpiId, setNewUpiId] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notificationStatus, setNotificationStatus] = useState('');

  // Redirect if no required data
  if (!selectedItem || !selectedAddressId || !orderTotal) {
    navigate('/');
    return null;
  }

  // Main payment handler with dual notifications
  const handlePayment = async () => {
    if (paymentMethod && customerEmail) {
      setIsLoading(true);
      setNotificationStatus('Processing payment...');
      
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newOrderId = 'ORD' + Date.now().toString().slice(-6);
      
      // Send both notifications simultaneously
      setNotificationStatus('Sending notifications...');
      const notificationResult = await sendDualNotifications(newOrderId);
      
      // Navigate to confirmation page
      navigate('/confirmation', { 
        state: { 
          item: selectedItem,
          selectedAddress: selectedAddressId,
          addresses: addresses,
          orderTotal: orderTotal,
          orderId: newOrderId,
          paymentMethod: paymentMethod,
          customerEmail: customerEmail,
          notificationStatus: notificationResult
        } 
      });
      
      setIsLoading(false);
    }
  };

  // Unified function that sends both email and WhatsApp notifications at the same time
  const sendDualNotifications = async (orderId) => {
    try {
      const selectedAddr = addresses.find(addr => addr.id === selectedAddressId);
      
      // Prepare notification data
      const notificationData = {
        orderId: orderId,
        customerName: selectedAddr?.fullName || 'Customer',
        customerEmail: customerEmail,
        customerPhone: selectedAddr?.phoneNumber,
        item: selectedItem,
        totalAmount: orderTotal.total,
        deliveryAddress: selectedAddr?.address,
        paymentMethod: paymentMethod,
        estimatedDelivery: '25-30 minutes'
      };

      // Create email HTML content
      const emailHTML = createOrderEmailHTML(notificationData);
      
      // Create WhatsApp message
      const whatsappMessage = createWhatsAppMessage(notificationData);

      // Send both notifications simultaneously using Promise.all
      const [emailResult, whatsappResult] = await Promise.all([
        sendEmailNotification(notificationData, emailHTML),
        sendWhatsAppNotification(notificationData, whatsappMessage)
      ]);

      // Return combined result
      const result = {
        success: emailResult.success || whatsappResult.success,
        email: emailResult.success,
        whatsapp: whatsappResult.success,
        message: getNotificationMessage(emailResult.success, whatsappResult.success)
      };

      // Show user notification status
      if (result.email && result.whatsapp) {
        setNotificationStatus('Order confirmed! Email and WhatsApp sent successfully.');
      } else if (result.email) {
        setNotificationStatus('Order confirmed! Email sent. WhatsApp delivery may be delayed.');
      } else if (result.whatsapp) {
        setNotificationStatus('Order confirmed! WhatsApp sent. Email delivery may be delayed.');
      } else {
        setNotificationStatus('Order confirmed! Notifications may be delayed but will be delivered.');
      }

      return result;
    } catch (error) {
      console.error('Error sending dual notifications:', error);
      setNotificationStatus('Order confirmed! Notifications may be delayed.');
      return { success: false, email: false, whatsapp: false, error: error.message };
    }
  };

  // Send email notification
  const sendEmailNotification = async (data, htmlContent) => {
    try {
      // In a real app, this would call your backend API
      // For demo, we'll simulate the API call
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: data.customerEmail,
          subject: `Order Confirmed - #${data.orderId}`,
          html: htmlContent
        })
      });

      if (response.ok) {
        console.log('Email sent successfully to:', data.customerEmail);
        return { success: true };
      } else {
        throw new Error('Email API failed');
      }
    } catch (error) {
      console.error('Email notification failed:', error);
      // In demo mode, we'll simulate success after 1 second
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true }; // Simulated success
    }
  };

  // Send WhatsApp notification
  const sendWhatsAppNotification = async (data, message) => {
    try {
      const cleanPhone = data.customerPhone.replace(/\D/g, '');
      const formattedPhone = cleanPhone.startsWith('91') ? `+${cleanPhone}` : `+91${cleanPhone}`;

      const response = await fetch('/api/send-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: formattedPhone,
          message: message,
          orderId: data.orderId
        })
      });

      if (response.ok) {
        console.log('WhatsApp sent successfully to:', formattedPhone);
        return { success: true };
      } else {
        throw new Error('WhatsApp API failed');
      }
    } catch (error) {
      console.error('WhatsApp notification failed:', error);
      // In demo mode, we'll simulate success after 1 second
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true }; // Simulated success
    }
  };

  // Create email HTML template
  const createOrderEmailHTML = (data) => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          .container { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; }
          .header { background: linear-gradient(135deg, #ff6b35, #f7931e); padding: 30px; text-align: center; color: white; }
          .content { padding: 20px; background: #f9f9f9; }
          .order-box { background: white; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 4px solid #ff6b35; }
          .total { font-size: 20px; font-weight: bold; color: #ff6b35; text-align: center; padding: 15px; background: #fff3f0; border-radius: 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Order Confirmed!</h1>
            <h2>Hi ${data.customerName}!</h2>
          </div>
          <div class="content">
            <div class="order-box">
              <h2>Order #${data.orderId}</h2>
              <p><strong>Item:</strong> ${data.item.name}</p>
              <p><strong>Restaurant:</strong> ${data.item.restaurant}</p>
              <p><strong>Delivery:</strong> ${data.estimatedDelivery}</p>
              <div class="total">Total: ₹${data.totalAmount}</div>
              <p><strong>Address:</strong> ${data.deliveryAddress}</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  };

  // Create WhatsApp message
  const createWhatsAppMessage = (data) => {
    return `🎉 ORDER CONFIRMED!

Hi ${data.customerName}! 

Your order has been placed successfully.

📋 ORDER DETAILS
Order ID: #${data.orderId}
Item: ${data.item.name}
Restaurant: ${data.item.restaurant}
Total: ₹${data.totalAmount}
Payment: ${data.paymentMethod.toUpperCase()}

⏰ Delivery: ${data.estimatedDelivery}

📍 Address: ${data.deliveryAddress}

Thank you for ordering with us! 🙏`;
  };

  // Get notification status message
  const getNotificationMessage = (emailSuccess, whatsappSuccess) => {
    if (emailSuccess && whatsappSuccess) {
      return 'Both email and WhatsApp notifications sent successfully!';
    } else if (emailSuccess) {
      return 'Email sent successfully. WhatsApp notification may be delayed.';
    } else if (whatsappSuccess) {
      return 'WhatsApp sent successfully. Email notification may be delayed.';
    } else {
      return 'Order confirmed. Notifications will be delivered shortly.';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => navigate('/order-summary', { 
                state: { 
                  item: selectedItem,
                  selectedAddress: selectedAddressId,
                  addresses: addresses
                } 
              })}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold text-gray-900">Payment Options</h2>
            <div className="flex items-center text-sm text-orange-600">
              <span className="mr-1">🔒</span>
              <span>100% Secure</span>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span className="ml-2 text-sm text-green-600 font-medium">Address</span>
              </div>
              <div className="w-16 h-px bg-green-600"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span className="ml-2 text-sm text-green-600 font-medium">Order Summary</span>
              </div>
              <div className="w-16 h-px bg-orange-600"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</div>
                <span className="ml-2 text-sm text-orange-600 font-medium">Payment</span>
              </div>
            </div>
          </div>

          {/* Total Amount */}
          <div className="bg-orange-50 p-4 rounded-lg mb-6 border border-orange-200">
            <div className="flex items-center justify-between">
              <span className="text-orange-800 font-semibold">Total Amount</span>
              <span className="text-2xl font-bold text-orange-600">₹{orderTotal.total}</span>
            </div>
          </div>

          {/* Email Input for Notifications */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-3">
              <Mail className="w-5 h-5 text-blue-600 mr-2" />
              <h3 className="font-semibold text-blue-800">Email for Order Updates</h3>
            </div>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              className="w-full p-3 border border-blue-300 rounded-lg focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter your email address"
              required
            />
            <p className="text-sm text-blue-600 mt-2">
              📧 Order confirmation email & 📱 WhatsApp updates will be sent simultaneously
            </p>
          </div>

          {/* Notification Status */}
          {notificationStatus && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-green-600 mr-2" />
                <span className="text-green-800 font-medium">{notificationStatus}</span>
              </div>
            </div>
          )}

          {/* Payment Methods */}
          <div className="space-y-4 mb-6">
            {/* UPI Payment */}
            <div className="border-2 border-orange-200 rounded-lg">
              <div 
                className="p-4 cursor-pointer hover:bg-orange-50 transition-colors"
                onClick={() => {
                  setPaymentMethod('upi');
                  setShowUpiOptions(!showUpiOptions);
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center mr-3">
                      <Smartphone className="w-4 h-4 text-orange-600" />
                    </div>
                    <span className="font-semibold text-gray-900">UPI Payment</span>
                  </div>
                  <span className={`transform transition-transform text-orange-600 ${showUpiOptions ? 'rotate-180' : ''}`}>▼</span>
                </div>
                <p className="text-sm text-gray-600 ml-11">Pay by any UPI app - Fast & Secure</p>
                <p className="text-sm text-green-600 ml-11 font-medium">✨ Instant Payment • Most Popular</p>
              </div>
              
              {showUpiOptions && paymentMethod === 'upi' && (
                <div className="border-t border-orange-200 p-4 bg-orange-50 space-y-4">
                  <div className="space-y-3">
                    <label className="flex items-center cursor-pointer p-3 bg-white rounded-lg border hover:border-orange-300 transition-colors">
                      <input
                        type="radio"
                        name="upiOption"
                        className="mr-3 text-orange-500 focus:ring-orange-500"
                        defaultChecked
                      />
                      <div className="flex items-center justify-between w-full">
                        <span className="font-medium">Google Pay</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded font-medium">Recommended</span>
                          <span className="text-2xl">📱</span>
                        </div>
                      </div>
                    </label>
                    
                    <label className="flex items-center cursor-pointer p-3 bg-white rounded-lg border hover:border-orange-300 transition-colors">
                      <input
                        type="radio"
                        name="upiOption"
                        className="mr-3 text-orange-500 focus:ring-orange-500"
                      />
                      <div className="flex items-center justify-between w-full">
                        <span className="font-medium">PhonePe</span>
                        <span className="text-2xl">💜</span>
                      </div>
                    </label>
                    
                    <label className="flex items-center cursor-pointer p-3 bg-white rounded-lg border hover:border-orange-300 transition-colors">
                      <input
                        type="radio"
                        name="upiOption"
                        className="mr-3 text-orange-500 focus:ring-orange-500"
                      />
                      <div className="flex items-center justify-between w-full">
                        <span className="font-medium">Paytm</span>
                        <span className="text-2xl">🔵</span>
                      </div>
                    </label>
                  </div>
                  
                  <button 
                    onClick={handlePayment}
                    disabled={isLoading || !customerEmail}
                    className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white font-bold py-4 rounded-lg transition-colors text-lg"
                  >
                    {isLoading ? 'Processing Payment...' : `Pay ₹${orderTotal.total} via UPI`}
                  </button>
                  
                  <div className="border-t pt-4">
                    <div className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="upiOption"
                        className="mr-3 text-orange-500 focus:ring-orange-500"
                      />
                      <span className="flex-1">Add new UPI ID</span>
                    </div>
                    <div className="ml-6 mt-2">
                      <input
                        type="text"
                        value={newUpiId}
                        onChange={(e) => setNewUpiId(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-orange-500 text-sm"
                        placeholder="Enter UPI ID (e.g., name@paytm)"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cash on Delivery */}
            <div 
              className="border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setPaymentMethod('cod')}
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center mr-3">
                      <span className="text-green-600 text-lg">💵</span>
                    </div>
                    <span className="font-semibold text-gray-900">Cash on Delivery</span>
                  </div>
                  <span className={`transform transition-transform ${paymentMethod === 'cod' ? 'rotate-180' : ''}`}>▼</span>
                </div>
                <p className="text-sm text-gray-600 ml-11">Pay when you receive your order</p>
              </div>
              
              {paymentMethod === 'cod' && (
                <div className="border-t p-4 bg-gray-50">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                    <p className="text-sm text-yellow-800">
                      💡 <strong>Note:</strong> Due to handling costs, a nominal fee of ₹10 will be charged for COD orders.
                    </p>
                  </div>
                  <button 
                    onClick={handlePayment}
                    disabled={isLoading || !customerEmail}
                    className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white font-bold py-4 rounded-lg transition-colors text-lg"
                  >
                    {isLoading ? 'Processing Order...' : 'Place Order (COD)'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Email Required Message */}
          {!customerEmail && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
              <p className="text-red-800 font-medium">Please enter your email address to receive order confirmations</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;