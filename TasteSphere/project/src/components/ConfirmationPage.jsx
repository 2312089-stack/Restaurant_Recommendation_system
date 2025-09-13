import React, { useState } from 'react';
import { CheckCircle, Star, HelpCircle, MessageCircle, Edit3, X, XCircle, Mail, MessageSquare, AlertTriangle } from 'lucide-react';

const ConfirmationPage = () => {
  // Mock data for demonstration
  const selectedItem = {
    name: "Butter Chicken",
    restaurant: "Delhi Darbar",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=300&h=200&fit=crop",
    price: "₹299",
    rating: 4.5
  };
  
  const orderTotal = {
    itemPrice: 299,
    deliveryFee: 40,
    platformFee: 5,
    gst: 15,
    total: 359
  };
  
  const orderId = "ORD" + Math.floor(Math.random() * 100000);
  
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [orderCancelled, setOrderCancelled] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [cancelReason, setCancelReason] = useState('');
  const [notificationPreference, setNotificationPreference] = useState('');

  const cancelReasons = [
    'Change of mind',
    'Ordered by mistake',
    'Found better price elsewhere',
    'Delivery taking too long',
    'Restaurant is closed',
    'Payment issues',
    'Other'
  ];

  const handleCancelOrder = () => {
    setOrderCancelled(true);
    setShowCancelModal(false);
    setShowNotificationModal(true);
  };

  const sendNotification = () => {
    // Simulate sending notification
    console.log(`Sending ${notificationPreference} notification for cancelled order ${orderId}`);
    
    if (notificationPreference === 'email') {
      // Simulate email notification
      console.log(`Email sent to customer about order cancellation`);
    } else if (notificationPreference === 'whatsapp') {
      // Simulate WhatsApp notification
      console.log(`WhatsApp message sent about order cancellation`);
    }
    
    setShowNotificationModal(false);
    
    // Show success message
    setTimeout(() => {
      alert(`Cancellation notification sent via ${notificationPreference}!`);
    }, 1000);
  };

  const CancelOrderModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <XCircle className="w-6 h-6 text-red-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Cancel Order</h3>
          </div>
          <button
            onClick={() => setShowCancelModal(false)}
            className="text-gray-500 hover:text-gray-700 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-4">
            Are you sure you want to cancel order #{orderId}?
          </p>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason for cancellation
            </label>
            <select
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:border-red-500 focus:ring-red-500"
            >
              <option value="">Select a reason</option>
              {cancelReasons.map((reason) => (
                <option key={reason} value={reason}>{reason}</option>
              ))}
            </select>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
            <div className="flex items-center">
              <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2" />
              <p className="text-sm text-yellow-800">
                Cancellation charges may apply based on order status.
              </p>
            </div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => setShowCancelModal(false)}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Keep Order
          </button>
          <button
            onClick={handleCancelOrder}
            disabled={!cancelReason}
            className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Cancel Order
          </button>
        </div>
      </div>
    </div>
  );

  const NotificationModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Order Cancelled Successfully</h3>
          <p className="text-sm text-gray-600">
            How would you like to receive your cancellation confirmation?
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => setNotificationPreference('email')}
            className={`w-full p-4 border rounded-lg transition-colors flex items-center ${
              notificationPreference === 'email' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <Mail className="w-5 h-5 text-blue-600 mr-3" />
            <div className="text-left">
              <p className="font-medium text-gray-900">Email Notification</p>
              <p className="text-sm text-gray-600">Get confirmation via email</p>
            </div>
          </button>

          <button
            onClick={() => setNotificationPreference('whatsapp')}
            className={`w-full p-4 border rounded-lg transition-colors flex items-center ${
              notificationPreference === 'whatsapp' 
                ? 'border-green-500 bg-green-50' 
                : 'border-gray-200 hover:border-green-300'
            }`}
          >
            <MessageSquare className="w-5 h-5 text-green-600 mr-3" />
            <div className="text-left">
              <p className="font-medium text-gray-900">WhatsApp Notification</p>
              <p className="text-sm text-gray-600">Get confirmation via WhatsApp</p>
            </div>
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Refund Information:</span> Your refund of ₹{orderTotal.total} will be processed within 3-5 business days to your original payment method.
          </p>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => {
              setShowNotificationModal(false);
              // Simulate navigation
              alert('Redirecting to home page...');
            }}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Skip
          </button>
          <button
            onClick={sendNotification}
            disabled={!notificationPreference}
            className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Send Notification
          </button>
        </div>
      </div>
    </div>
  );

  const HelpModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <HelpCircle className="w-6 h-6 text-orange-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Help & Support</h3>
          </div>
          <button
            onClick={() => setShowHelpModal(false)}
            className="text-gray-500 hover:text-gray-700 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-3">
          <button className="w-full text-left p-4 hover:bg-orange-50 rounded-lg transition-colors border border-gray-200 hover:border-orange-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-orange-600">📍</span>
              </div>
              <span className="font-medium text-gray-900">Track Order</span>
            </div>
          </button>
          
          <button className="w-full text-left p-4 hover:bg-orange-50 rounded-lg transition-colors border border-gray-200 hover:border-orange-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-orange-600">📋</span>
              </div>
              <span className="font-medium text-gray-900">Order History</span>
            </div>
          </button>
          
          <button className="w-full text-left p-4 hover:bg-orange-50 rounded-lg transition-colors border border-gray-200 hover:border-orange-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                <MessageCircle className="w-4 h-4 text-orange-600" />
              </div>
              <span className="font-medium text-gray-900">Contact Support</span>
            </div>
          </button>

          {/* Cancel Order Button in Help Modal */}
          <button 
            onClick={() => {
              setShowHelpModal(false);
              setShowCancelModal(true);
            }}
            className="w-full text-left p-4 hover:bg-red-50 rounded-lg transition-colors border border-gray-200 hover:border-red-200"
          >
            <div className="flex items-center">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                <XCircle className="w-4 h-4 text-red-600" />
              </div>
              <span className="font-medium text-gray-900">Cancel Order</span>
            </div>
          </button>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 text-center">
            Need immediate assistance? Call us at 
            <span className="font-medium text-orange-600"> 1800-123-4567</span>
          </p>
        </div>
      </div>
    </div>
  );

  const ReviewModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Rate Your Experience</h3>
          <button
            onClick={() => setShowReviewModal(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {selectedItem && (
          <div className="flex items-center space-x-3 mb-4">
            <img src={selectedItem.image} alt={selectedItem.name} className="w-12 h-12 object-cover rounded-lg" />
            <div>
              <h4 className="font-medium text-gray-900">{selectedItem.name}</h4>
              <p className="text-sm text-gray-600">{selectedItem.restaurant}</p>
            </div>
          </div>
        )}

        <div className="mb-4">
          <p className="text-sm text-gray-700 mb-2">How was your order?</p>
          <div className="flex items-center space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="text-2xl transition-colors"
              >
                <Star 
                  className={`w-8 h-8 ${
                    star <= rating 
                      ? 'text-orange-500 fill-current' 
                      : 'text-gray-300'
                  }`} 
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-orange-500 resize-none"
            rows="3"
            placeholder="Share your experience (optional)"
          />
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => setShowReviewModal(false)}
            className="flex-1 text-gray-600 font-medium py-2"
          >
            Skip
          </button>
          <button
            onClick={() => {
              setShowReviewModal(false);
              setRating(0);
              setReview('');
            }}
            disabled={rating === 0}
            className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white font-semibold py-2 rounded-lg transition-colors"
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Order Details</h2>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowHelpModal(true)}
                className="p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                title="Help & Support"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Order Status Card */}
          <div className={`${
            orderCancelled 
              ? 'bg-gradient-to-r from-red-50 to-red-100 border border-red-200' 
              : 'bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200'
          } rounded-lg p-6 mb-6`}>
            <div className="flex items-center justify-center mb-4">
              <div className={`w-16 h-16 ${
                orderCancelled ? 'bg-red-500' : 'bg-orange-500'
              } rounded-full flex items-center justify-center`}>
                {orderCancelled ? (
                  <XCircle className="w-8 h-8 text-white" />
                ) : (
                  <CheckCircle className="w-8 h-8 text-white" />
                )}
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
              {orderCancelled ? 'Order Cancelled' : 'Order Confirmed!'}
            </h3>
            <p className="text-center text-gray-600 mb-4">Order ID: #{orderId}</p>
            
            {!orderCancelled && (
              <>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center text-sm">
                    <div className="text-center">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mx-auto mb-1"></div>
                      <p className="font-medium text-orange-600">Confirmed</p>
                      <p className="text-gray-500">Now</p>
                    </div>
                    <div className="flex-1 h-px bg-gray-300 mx-2"></div>
                    <div className="text-center">
                      <div className="w-3 h-3 bg-gray-300 rounded-full mx-auto mb-1"></div>
                      <p className="font-medium text-gray-400">Preparing</p>
                      <p className="text-gray-400">15 min</p>
                    </div>
                    <div className="flex-1 h-px bg-gray-300 mx-2"></div>
                    <div className="text-center">
                      <div className="w-3 h-3 bg-gray-300 rounded-full mx-auto mb-1"></div>
                      <p className="font-medium text-gray-400">Delivery</p>
                      <p className="text-gray-400">25-30 min</p>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <p className="text-sm text-gray-600">Estimated delivery time: <span className="font-semibold text-orange-600">25-30 minutes</span></p>
                </div>
              </>
            )}

            {orderCancelled && (
              <div className="bg-white rounded-lg p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Reason:</span> {cancelReason}
                  </p>
                  <p className="text-sm text-gray-600">
                    Refund of ₹{orderTotal.total} will be processed within 3-5 business days
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Order Item Details */}
          {selectedItem && (
            <div className="border rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-4">
                <img src={selectedItem.image} alt={selectedItem.name} className="w-16 h-16 object-cover rounded-lg" />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{selectedItem.name}</h4>
                  <p className="text-sm text-gray-600">{selectedItem.restaurant}</p>
                  <div className="flex items-center mt-1">
                    <Star className="w-4 h-4 text-orange-500 fill-current" />
                    <span className="ml-1 text-sm text-gray-600">{selectedItem.rating}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{selectedItem.price}</p>
                  <p className="text-xs text-gray-500">Qty: 1</p>
                </div>
              </div>
            </div>
          )}

          {/* Order Summary */}
          {orderTotal && (
            <div className="border rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Order Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span>₹{orderTotal.itemPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>₹{orderTotal.deliveryFee}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Fee</span>
                  <span>₹{orderTotal.platformFee}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST</span>
                  <span>₹{orderTotal.gst}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-semibold">
                  <span>{orderCancelled ? 'Refund Amount' : 'Total Paid'}</span>
                  <span className={orderCancelled ? 'text-red-600' : 'text-orange-600'}>₹{orderTotal.total}</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-4">
            {orderCancelled ? (
              <button 
                onClick={() => alert('Redirecting to menu...')}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Browse Menu
              </button>
            ) : (
              <>
                <button 
                  onClick={() => alert('Redirecting to order again...')}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  Order Again
                </button>
                <button 
                  onClick={() => setShowReviewModal(true)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Rate Order
                </button>
              </>
            )}
          </div>

          {/* Support Info */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Need help with your order?</p>
                <p className="text-xs text-gray-600">Our support team is here to assist you</p>
              </div>
              <button 
                onClick={() => setShowHelpModal(true)}
                className="text-orange-600 hover:text-orange-700 font-medium text-sm"
              >
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {showHelpModal && <HelpModal />}
      {showReviewModal && <ReviewModal />}
      {showCancelModal && <CancelOrderModal />}
      {showNotificationModal && <NotificationModal />}
    </div>
  );
};

export default ConfirmationPage;