import React from 'react';

import { useState } from 'react';
import { ArrowLeft, Home, Briefcase, Plus, X, Save, Locate } from 'lucide-react';
const AddressForm = ({
  address,
  onSave,
  onCancel,
  isEdit = false
}) => {
  const [formData, setFormData] = useState({
    fullName: address?.fullName || '',
    phoneNumber: address?.phoneNumber || '',
    alternatePhone: address?.alternatePhone || '',
    pincode: address?.pincode || '',
    state: address?.state || '',
    city: address?.city || '',
    houseNo: address?.houseNo || '',
    roadArea: address?.roadArea || '',
    landmark: address?.landmark || '',
    type: address?.type || 'home',
    isDefault: address?.isDefault || false,
    ...address
  });
  const [showAlternatePhone, setShowAlternatePhone] = useState(!!address?.alternatePhone);
  const [showLandmark, setShowLandmark] = useState(!!address?.landmark);
  const [errors, setErrors] = useState({});
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.houseNo.trim()) newErrors.houseNo = 'House number is required';
    if (!formData.roadArea.trim()) newErrors.roadArea = 'Road/Area is required';

    // Phone number validation
    if (formData.phoneNumber && !/^\+?[\d\s-()]{10,}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }

    // Pincode validation
    if (formData.pincode && !/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };
  const handleUseLocation = () => {
    // Simulate location detection
    setFormData(prev => ({
      ...prev,
      pincode: '400001',
      state: 'Maharashtra',
      city: 'Mumbai'
    }));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center space-x-4"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onCancel,
    className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
  }, /*#__PURE__*/React.createElement(ArrowLeft, {
    className: "w-5 h-5 text-gray-600 dark:text-gray-400"
  })), /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl font-bold text-gray-900 dark:text-white"
  }, isEdit ? 'Edit Address' : 'Add New Address')), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit,
    className: "bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
  }, "Full Name ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-500"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: formData.fullName,
    onChange: e => handleInputChange('fullName', e.target.value),
    className: `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${errors.fullName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`,
    placeholder: "Enter your full name"
  }), errors.fullName && /*#__PURE__*/React.createElement("p", {
    className: "text-red-500 text-sm mt-1"
  }, errors.fullName)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
  }, "Phone Number ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-500"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "tel",
    value: formData.phoneNumber,
    onChange: e => handleInputChange('phoneNumber', e.target.value),
    className: `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`,
    placeholder: "Enter your phone number"
  }), errors.phoneNumber && /*#__PURE__*/React.createElement("p", {
    className: "text-red-500 text-sm mt-1"
  }, errors.phoneNumber), !showAlternatePhone && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowAlternatePhone(true),
    className: "flex items-center space-x-1 text-orange-500 text-sm mt-2 hover:text-orange-600"
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "w-4 h-4"
  }), /*#__PURE__*/React.createElement("span", null, "Add Alternate Phone Number"))), showAlternatePhone && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300"
  }, "Alternate Phone Number"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setShowAlternatePhone(false);
      handleInputChange('alternatePhone', '');
    },
    className: "text-gray-400 hover:text-gray-600"
  }, /*#__PURE__*/React.createElement(X, {
    className: "w-4 h-4"
  }))), /*#__PURE__*/React.createElement("input", {
    type: "tel",
    value: formData.alternatePhone,
    onChange: e => handleInputChange('alternatePhone', e.target.value),
    className: "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white",
    placeholder: "Enter alternate phone number"
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
  }, "Pincode ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-500"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: formData.pincode,
    onChange: e => handleInputChange('pincode', e.target.value),
    className: `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${errors.pincode ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`,
    placeholder: "Enter pincode",
    maxLength: 6
  }), errors.pincode && /*#__PURE__*/React.createElement("p", {
    className: "text-red-500 text-sm mt-1"
  }, errors.pincode)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-end"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleUseLocation,
    className: "flex items-center space-x-2 px-4 py-2 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors"
  }, /*#__PURE__*/React.createElement(Locate, {
    className: "w-4 h-4"
  }), /*#__PURE__*/React.createElement("span", null, "Use My Location")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
  }, "State ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-500"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: formData.state,
    onChange: e => handleInputChange('state', e.target.value),
    className: `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${errors.state ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`,
    placeholder: "Enter state"
  }), errors.state && /*#__PURE__*/React.createElement("p", {
    className: "text-red-500 text-sm mt-1"
  }, errors.state)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
  }, "City ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-500"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: formData.city,
    onChange: e => handleInputChange('city', e.target.value),
    className: `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${errors.city ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`,
    placeholder: "Enter city"
  }), errors.city && /*#__PURE__*/React.createElement("p", {
    className: "text-red-500 text-sm mt-1"
  }, errors.city))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
  }, "House No., Building Name ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-500"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: formData.houseNo,
    onChange: e => handleInputChange('houseNo', e.target.value),
    className: `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${errors.houseNo ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`,
    placeholder: "House No., Building Name"
  }), errors.houseNo && /*#__PURE__*/React.createElement("p", {
    className: "text-red-500 text-sm mt-1"
  }, errors.houseNo)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
  }, "Road name, Area, Colony ", /*#__PURE__*/React.createElement("span", {
    className: "text-red-500"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: formData.roadArea,
    onChange: e => handleInputChange('roadArea', e.target.value),
    className: `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${errors.roadArea ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`,
    placeholder: "Road name, Area, Colony"
  }), errors.roadArea && /*#__PURE__*/React.createElement("p", {
    className: "text-red-500 text-sm mt-1"
  }, errors.roadArea), !showLandmark && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowLandmark(true),
    className: "flex items-center space-x-1 text-orange-500 text-sm mt-2 hover:text-orange-600"
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "w-4 h-4"
  }), /*#__PURE__*/React.createElement("span", null, "Add Nearby Famous Shop/Mall/Landmark"))), showLandmark && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-2"
  }, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300"
  }, "Nearby Famous Shop/Mall/Landmark"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setShowLandmark(false);
      handleInputChange('landmark', '');
    },
    className: "text-gray-400 hover:text-gray-600"
  }, /*#__PURE__*/React.createElement(X, {
    className: "w-4 h-4"
  }))), /*#__PURE__*/React.createElement("input", {
    type: "text",
    value: formData.landmark,
    onChange: e => handleInputChange('landmark', e.target.value),
    className: "w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent dark:bg-gray-700 dark:text-white",
    placeholder: "e.g., Near Phoenix Mall, Opposite McDonald's"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
  }, "Type of Address"), /*#__PURE__*/React.createElement("div", {
    className: "flex space-x-4"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleInputChange('type', 'home'),
    className: `flex items-center space-x-2 px-4 py-3 border-2 rounded-lg transition-colors ${formData.type === 'home' ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300' : 'border-gray-300 dark:border-gray-600 hover:border-orange-300 text-gray-700 dark:text-gray-300'}`
  }, /*#__PURE__*/React.createElement(Home, {
    className: "w-5 h-5"
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-medium"
  }, "Home")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleInputChange('type', 'work'),
    className: `flex items-center space-x-2 px-4 py-3 border-2 rounded-lg transition-colors ${formData.type === 'work' ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300' : 'border-gray-300 dark:border-gray-600 hover:border-orange-300 text-gray-700 dark:text-gray-300'}`
  }, /*#__PURE__*/React.createElement(Briefcase, {
    className: "w-5 h-5"
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-medium"
  }, "Work")))), /*#__PURE__*/React.createElement("div", {
    className: "flex space-x-4 pt-4"
  }, /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium"
  }, /*#__PURE__*/React.createElement(Save, {
    className: "w-4 h-4"
  }), /*#__PURE__*/React.createElement("span", null, "Save Address")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onCancel,
    className: "px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
  }, "Cancel")))));
};
export default AddressForm;