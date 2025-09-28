import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import { signToken } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { identifier, password, userType } = body;

    console.log('🔐 Login attempt for:', identifier, 'as', userType);

    // Validation
    if (!identifier || !password || !userType) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Find user by email, registration number, or employee ID
    let user;
    if (userType === 'student') {
      user = await User.findOne({
        $or: [
          { email: identifier.toLowerCase() },
          { registrationNumber: identifier }
        ],
        userType: 'student'
      });
    } else {
      user = await User.findOne({
        $or: [
          { email: identifier.toLowerCase() },
          { employeeId: identifier }
        ],
        userType: userType
      });
    }

    if (!user) {
      console.log('❌ User not found for identifier:', identifier);
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      console.log('❌ Invalid password for user:', user.email);
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if user is active
    if (!user.isActive) {
      console.log('❌ User account deactivated:', user.email);
      return NextResponse.json(
        { error: 'Account is deactivated. Please contact administrator.' },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = await signToken({
      userId: user._id.toString(),
      email: user.email,
      userType: user.userType
    });

    console.log('✅ Login successful for user:', user.email);

    // Create response
    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userType: user.userType,
        registrationNumber: user.registrationNumber,
        employeeId: user.employeeId,
        branch: user.branch,
        yearOfStudy: user.yearOfStudy,
        department: user.department
      }
    });

    // Set HTTP-only cookie with proper settings
    response.cookies.set('authToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/'
    });

    console.log('🍪 Cookie set successfully');

    return response;

  } catch (error: any) {
    console.error('❌ Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
