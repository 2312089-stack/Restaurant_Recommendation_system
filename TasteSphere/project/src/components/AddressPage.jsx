import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Home, Building, MapPin, CheckCircle } from 'lucide-react';
import AddressForm from './AddressForm'; // Import your existing AddressForm

const AddressPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedItem = location.state?.item; // Get item from navigation state
  
  const [selectedAddress, setSelectedAddress] = useState('');
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([
    { 
      id: 1, 
      type: 'Home', 
      address: '7/A, Toovey puram, Thoothukkudi 628003', 
      landmark: 'Near Apollo Hospital', 
      fullName: 'Raja Varsheni', 
      phoneNumber: '9514526109' 
    },
    { 
      id: 2, 
      type: 'Work', 
      address: '456 IT Park, OMR, Chennai - 600096', 
      landmark: 'Opposite to Food Court', 
      fullName: 'Raja Varsheni', 
      phoneNumber: '9514526109' 
    },
    { 
      id: 3, 
      type: 'Other', 
      address: '789 Anna Salai, Chennai - 600002', 
      landmark: 'Metro Station nearby', 
      fullName: 'Raja Varsheni', 
      phoneNumber: '9514526109' 
    }
  ]);

  // Redirect if no item selected
  if (!selectedItem) {
    navigate('/');
    return null;
  }

  const handleAddressSelection = () => {
    if (selectedAddress) {
      navigate('/order-summary', { 
        state: { 
          item: selectedItem, 
          selectedAddress: selectedAddress 
        } 
      });
    }
  };

  const handleAddAddress = (newAddressData) => {
    const newId = savedAddresses.length + 1;
    const addressObj = {
      id: newId,
      type: newAddressData.type,
      address: `${newAddressData.houseNo}, ${newAddressData.roadArea}, ${newAddressData.city} - ${newAddressData.pincode}`,
      landmark: newAddressData.landmark,
      fullName: newAddressData.fullName,
      phoneNumber: newAddressData.phoneNumber
    };
    
    setSavedAddresses([...savedAddresses, addressObj]);
    setSelectedAddress(newId);
    setShowAddAddressForm(false);
    
    // Auto-navigate to order summary after adding address
    navigate('/order-summary', { 
      state: { 
        item: selectedItem, 
        selectedAddress: newId,
        addresses: [...savedAddresses, addressObj]
      } 
    });
  };

  const handleCancel = () => {
    if (showAddAddressForm) {
      setShowAddAddressForm(false);
    } else {
      navigate('/'); // Go back to home page
    }
  };

  if (showAddAddressForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <AddressForm
            onSave={handleAddAddress}
            onCancel={handleCancel}
            isEdit={false}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-6">
            <button 
              onClick={() => navigate('/')}
              className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold text-gray-900">Add delivery address</h2>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</div>
                <span className="ml-2 text-sm text-orange-600 font-medium">Address</span>
              </div>
              <div className="w-16 h-px bg-gray-300"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm">2</div>
                <span className="ml-2 text-sm text-gray-400">Order Summary</span>
              </div>
              <div className="w-16 h-px bg-gray-300"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm">3</div>
                <span className="ml-2 text-sm text-gray-400">Payment</span>
              </div>
            </div>
          </div>

          {/* Selected Item Display */}
          {selectedItem && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-3">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.name} 
                  className="w-16 h-16 object-cover rounded-lg" 
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedItem.name}</h3>
                  <p className="text-sm text-gray-600">{selectedItem.restaurant}</p>
                  <p className="font-bold text-orange-600">{selectedItem.price}</p>
                </div>
              </div>
            </div>
          )}

          {/* Saved Addresses */}
          <div className="space-y-4 mb-6">
            {savedAddresses.map(addr => (
              <div 
                key={addr.id} 
                className="border border-gray-200 rounded-lg p-4 hover:border-orange-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <label className="flex items-start cursor-pointer flex-1">
                    <input
                      type="radio"
                      name="address"
                      value={addr.id}
                      checked={selectedAddress === addr.id}
                      onChange={() => setSelectedAddress(addr.id)}
                      className="mt-1 mr-3 text-orange-500 focus:ring-orange-500"
                    />
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        {addr.type === 'Home' ? <Home className="w-4 h-4 mr-2 text-orange-600" /> :
                         addr.type === 'Work' ? <Building className="w-4 h-4 mr-2 text-orange-600" /> :
                         <MapPin className="w-4 h-4 mr-2 text-orange-600" />}
                        <span className="font-semibold text-gray-900">{addr.type}</span>
                      </div>
                      <p className="text-sm text-gray-800 font-medium mb-1">
                        {addr.fullName} | {addr.phoneNumber}
                      </p>
                      <p className="text-sm text-gray-600">{addr.address}</p>
                      {addr.landmark && (
                        <p className="text-xs text-gray-500 mt-1">{addr.landmark}</p>
                      )}
                    </div>
                  </label>
                  {selectedAddress === addr.id && (
                    <button 
                      onClick={handleAddressSelection}
                      className="ml-4 text-orange-600 hover:text-orange-700 px-3 py-1 bg-orange-50 rounded-md text-sm font-medium transition-colors"
                    >
                      Deliver Here
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowAddAddressForm(true)}
            className="w-full border-2 border-dashed border-orange-300 rounded-lg p-4 text-center hover:border-orange-400 hover:bg-orange-50 transition-colors text-orange-600 font-medium"
          >
            + Add New Address
          </button>

          <div className="flex space-x-4 mt-6">
            <button
              onClick={() => navigate('/')}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddressSelection}
              disabled={!selectedAddress}
              className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressPage;