import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  registrationNumber?: string;
  employeeId?: string;
  phone: string;
  password: string;
  userType: 'student' | 'admin' | 'warden' | 'mess';
  branch?: string;
  yearOfStudy?: number;
  roomPreference?: 'single' | 'triple';
  department?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>({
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
    required: function(this: IUser) { return this.userType === 'student'; }
  },
  employeeId: {
    type: String,
    sparse: true,
    unique: true,
    required: function(this: IUser) { return this.userType !== 'student'; }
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
    enum: ['student', 'admin', 'warden', 'mess'],
    required: [true, 'User type is required']
  },
  branch: {
    type: String,
    enum: ['cse', 'ece', 'ee', 'me', 'ce', 'iot'],
    required: function(this: IUser) { return this.userType === 'student'; }
  },
  yearOfStudy: {
    type: Number,
    min: 1,
    max: 4,
    required: function(this: IUser) { return this.userType === 'student'; }
  },
  roomPreference: {
    type: String,
    enum: ['single', 'triple'],
    default: 'triple'
  },
  department: {
    type: String,
    required: function(this: IUser) { return this.userType !== 'student'; }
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
  } catch (error: any) {
    next(error);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

// Index for better query performance
UserSchema.index({ email: 1 });
UserSchema.index({ registrationNumber: 1 });
UserSchema.index({ employeeId: 1 });

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
