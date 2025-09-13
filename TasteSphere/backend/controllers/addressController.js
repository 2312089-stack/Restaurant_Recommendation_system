// backend/controllers/addressController.js
import Address from '../models/Address.js';
import { validationResult } from 'express-validator';

const addressController = {
  // Get all addresses for a user
  getAllAddresses: async (req, res) => {
    try {
      const addresses = await Address.find({ userId: req.user.id })
        .sort({ isDefault: -1, createdAt: -1 });
      
      res.status(200).json({
        success: true,
        data: addresses,
        count: addresses.length,
        message: 'Addresses retrieved successfully'
      });
    } catch (error) {
      console.error('Get addresses error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve addresses',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Get single address by ID
  getAddressById: async (req, res) => {
    try {
      const address = await Address.findOne({
        _id: req.params.id,
        userId: req.user.id
      });
      
      if (!address) {
        return res.status(404).json({
          success: false,
          message: 'Address not found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: address,
        message: 'Address retrieved successfully'
      });
    } catch (error) {
      console.error('Get address by ID error:', error);
      
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'Invalid address ID format'
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve address',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Create new address
  createAddress: async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const addressData = {
        ...req.body,
        userId: req.user.id
      };

      // If this is being set as default, unset all other defaults
      if (addressData.isDefault) {
        await Address.updateMany(
          { userId: req.user.id },
          { isDefault: false }
        );
      }

      const newAddress = new Address(addressData);
      await newAddress.save();
      
      res.status(201).json({
        success: true,
        data: newAddress,
        message: 'Address created successfully'
      });
    } catch (error) {
      console.error('Create address error:', error);
      
      if (error.name === 'ValidationError') {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: Object.values(error.errors).map(err => ({
            field: err.path,
            message: err.message
          }))
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Failed to create address',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Update existing address
  updateAddress: async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const address = await Address.findOne({
        _id: req.params.id,
        userId: req.user.id
      });
      
      if (!address) {
        return res.status(404).json({
          success: false,
          message: 'Address not found'
        });
      }

      // If setting as default, unset all other defaults
      if (req.body.isDefault && !address.isDefault) {
        await Address.updateMany(
          { userId: req.user.id, _id: { $ne: req.params.id } },
          { isDefault: false }
        );
      }

      // Update the address
      Object.assign(address, req.body);
      await address.save();
      
      res.status(200).json({
        success: true,
        data: address,
        message: 'Address updated successfully'
      });
    } catch (error) {
      console.error('Update address error:', error);
      
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'Invalid address ID format'
        });
      }
      
      if (error.name === 'ValidationError') {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: Object.values(error.errors).map(err => ({
            field: err.path,
            message: err.message
          }))
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Failed to update address',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Delete address
  deleteAddress: async (req, res) => {
    try {
      const address = await Address.findOne({
        _id: req.params.id,
        userId: req.user.id
      });
      
      if (!address) {
        return res.status(404).json({
          success: false,
          message: 'Address not found'
        });
      }

      // If deleting default address, set another address as default
      if (address.isDefault) {
        const nextAddress = await Address.findOne({
          userId: req.user.id,
          _id: { $ne: req.params.id }
        }).sort({ createdAt: -1 });
        
        if (nextAddress) {
          nextAddress.isDefault = true;
          await nextAddress.save();
        }
      }

      await Address.findByIdAndDelete(req.params.id);
      
      res.status(200).json({
        success: true,
        message: 'Address deleted successfully'
      });
    } catch (error) {
      console.error('Delete address error:', error);
      
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'Invalid address ID format'
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Failed to delete address',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Set address as default
  setDefaultAddress: async (req, res) => {
    try {
      const address = await Address.findOne({
        _id: req.params.id,
        userId: req.user.id
      });
      
      if (!address) {
        return res.status(404).json({
          success: false,
          message: 'Address not found'
        });
      }

      // Set all other addresses to not default
      await Address.updateMany(
        { userId: req.user.id },
        { isDefault: false }
      );

      // Set this address as default
      address.isDefault = true;
      await address.save();
      
      res.status(200).json({
        success: true,
        data: address,
        message: 'Default address updated successfully'
      });
    } catch (error) {
      console.error('Set default address error:', error);
      
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          message: 'Invalid address ID format'
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Failed to set default address',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Get default address
  getDefaultAddress: async (req, res) => {
    try {
      const defaultAddress = await Address.findOne({
        userId: req.user.id,
        isDefault: true
      });
      
      if (!defaultAddress) {
        return res.status(404).json({
          success: false,
          message: 'No default address found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: defaultAddress,
        message: 'Default address retrieved successfully'
      });
    } catch (error) {
      console.error('Get default address error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve default address',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
};

export default addressController;