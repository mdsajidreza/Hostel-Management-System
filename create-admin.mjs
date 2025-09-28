import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

// Define the User schema directly in this file since we can't import from TypeScript
const UserSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  registrationNumber: {
    type: String,
    sparse: true,
    unique: true,
    required: function() { return this.userType === 'student'; }
  },
  employeeId: {
    type: String,
    sparse: true,
    unique: true,
    required: function() { return this.userType !== 'student'; }
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    match: [/^\d{10}$/, 'Please enter a valid 10-digit phone number']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  userType: {
    type: String,
    enum: ['student', 'admin', 'warden'],
    required: [true, 'User type is required']
  },
  branch: {
    type: String,
    enum: ['cse', 'ece', 'ee', 'me', 'ce', 'iot'],
    required: function() { return this.userType === 'student'; }
  },
  yearOfStudy: {
    type: Number,
    min: 1,
    max: 4,
    required: function() { return this.userType === 'student'; }
  },
  roomPreference: {
    type: String,
    enum: ['single', 'triple'],
    default: 'triple'
  },
  department: {
    type: String,
    required: function() { return this.userType !== 'student'; }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Create the model
const User = mongoose.models.User || mongoose.model('User', UserSchema);

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hostel-management';

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

async function createAdmin() {
  try {
    await connectDB();

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admingecv@gmail.com' });
    if (existingAdmin) {
      console.log('❌ Admin user already exists!');
      console.log('📧 Existing Email:', existingAdmin.email);
      console.log('👤 User Type:', existingAdmin.userType);
      await mongoose.connection.close();
      process.exit(1);
    }

    // Create admin user
    const adminUser = new User({
      firstName: 'Admin',
      lastName: 'GEC Vaishali',
      email: 'admingecv@gmail.com',
      employeeId: 'ADMIN001',
      phone: '9876543210',
      password: 'ADMINadmin', // This will be automatically hashed by pre-save middleware
      userType: 'admin',
      department: 'Administration',
      isActive: true
    });

    const savedAdmin = await adminUser.save();
    
    console.log('✅ Admin user created successfully!');
    console.log('🆔 ID:', savedAdmin._id);
    console.log('📧 Email: admingecv@gmail.com');
    console.log('🔑 Password: ADMINadmin');
    console.log('👤 User Type: admin');
    console.log('🏢 Department: Administration');
    console.log('📞 Phone: 9876543210');
    console.log('🆔 Employee ID: ADMIN001');
    
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Run the function
createAdmin();
