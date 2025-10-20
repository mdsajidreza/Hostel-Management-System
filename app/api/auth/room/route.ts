import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
   
    const rooms = [
      { 
        id: "1", 
        roomNo: "A-101", 
        block: "A", 
        floor: 1, 
        capacity: 2, 
        isOccupied: false, 
        occupiedBy: null,
        createdAt: new Date().toISOString()
      },
      { 
        id: "2", 
        roomNo: "A-102", 
        block: "A", 
        floor: 1, 
        capacity: 2, 
        isOccupied: true, 
        occupiedBy: "REG2025001",
        createdAt: new Date().toISOString()
      },
      { 
        id: "3", 
        roomNo: "B-201", 
        block: "B", 
        floor: 2, 
        capacity: 3, 
        isOccupied: false, 
        occupiedBy: null,
        createdAt: new Date().toISOString()
      },
      { 
        id: "4", 
        roomNo: "B-202", 
        block: "B", 
        floor: 2, 
        capacity: 3, 
        isOccupied: true, 
        occupiedBy: "REG2025002",
        createdAt: new Date().toISOString()
      },
    ];

    return NextResponse.json({
      success: true,
      message: "Rooms fetched successfully",
      data: rooms,
      total: rooms.length
    });

  } catch (error) {
    console.error("Error fetching rooms:", error);
    return NextResponse.json(
      { 
        success: false, 
        message: "Error fetching rooms",
        error: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    
    const { roomNo, block, floor, capacity } = body;
    
    if (!roomNo || !block || !floor || !capacity) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Missing required fields: roomNo, block, floor, capacity" 
        },
        { status: 400 }
      );
    }

    const newRoom = {
      id: Date.now().toString(), // Temporary ID (database में auto-generated होगी)
      roomNo: roomNo.trim().toUpperCase(),
      block: block.trim().toUpperCase(),
      floor: parseInt(floor),
      capacity: parseInt(capacity),
      isOccupied: false,
      occupiedBy: null,
      createdAt: new Date().toISOString()
    };

 
    
    return NextResponse.json({
      success: true,
      message: "Room created successfully",
      data: newRoom
    }, { status: 201 });

  } catch (error) {
    console.error("Error creating room:", error);
    return NextResponse.json(
      { 
        success: false, 
        message: "Error creating room",
        error: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
