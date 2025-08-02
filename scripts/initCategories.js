const mongoose = require('mongoose');
const Category = require('../models/categoryModel');
const connectDB = require('../config/db');

// Load env vars
require('dotenv').config();

// Connect to database
connectDB();

const categories = [
  {
    name: 'Technical Support',
    description: 'Issues related to hardware, software, or network problems'
  },
  {
    name: 'Account Issues',
    description: 'Problems with user accounts, passwords, or permissions'
  },
  {
    name: 'Billing',
    description: 'Questions or issues related to billing and payments'
  },
  {
    name: 'Feature Request',
    description: 'Suggestions for new features or improvements'
  },
  {
    name: 'General Inquiry',
    description: 'General questions or information requests'
  }
];

const initCategories = async () => {
  try {
    // Check if categories already exist
    const count = await Category.countDocuments();
    
    if (count === 0) {
      // Insert default categories
      await Category.insertMany(categories);
      console.log('Default categories inserted successfully');
    } else {
      console.log('Categories already exist in the database');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error initializing categories:', error);
    process.exit(1);
  }
};

initCategories();
