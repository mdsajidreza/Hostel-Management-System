import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import { signToken } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      registrationNumber,
      employeeId,
      phone,
      password,
      confirmPassword,
      userType,
      branch,
      yearOfStudy,
      roomPreference,
      department
    } = body;

    console.log('📝 Registration attempt for:', email, 'as', userType);

    // Validation
    if (!firstName || !lastName || !email || !phone || !password || !userType) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: 'Passwords do not match' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    // Check registration number or employee ID
    if (userType === 'student') {
      if (!registrationNumber || !branch || !yearOfStudy) {
        return NextResponse.json(
          { error: 'Registration number, branch, and year of study are required for students' },
          { status: 400 }
        );
      }
      
      const existingRegNum = await User.findOne({ registrationNumber });
      if (existingRegNum) {
        return NextResponse.json(
          { error: 'User with this registration number already exists' },
          { status: 400 }
        );
      }
    } else {
      if (!employeeId || !department) {
        return NextResponse.json(
          { error: 'Employee ID and department are required for staff' },
          { status: 400 }
        );
      }
      
      const existingEmpId = await User.findOne({ employeeId });
      if (existingEmpId) {
        return NextResponse.json(
          { error: 'User with this employee ID already exists' },
          { status: 400 }
        );
      }
    }

    // Create user
    const userData: any = {
      firstName,
      lastName,
      email: email.toLowerCase(),
      phone,
      password,
      userType
    };

    if (userType === 'student') {
      userData.registrationNumber = registrationNumber;
      userData.branch = branch;
      userData.yearOfStudy = parseInt(yearOfStudy);
      userData.roomPreference = roomPreference || 'triple';
    } else {
      userData.employeeId = employeeId;
      userData.department = department;
    }

    const user = new User(userData);
    await user.save();

    console.log('✅ User registered successfully:', user.email);

    // Generate JWT token
    const token = await signToken({
      userId: user._id.toString(),
      email: user.email,
      userType: user.userType
    });

    // Create response
    const response = NextResponse.json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userType: user.userType
      }
    }, { status: 201 });

    // Set HTTP-only cookie with proper settings
    response.cookies.set('authToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });

    console.log('🍪 Cookie set successfully for new user');

    return response;

  } catch (error: any) {
    console.error('❌ Registration error:', error);
    
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return NextResponse.json(
        { error: `${field} already exists` },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
