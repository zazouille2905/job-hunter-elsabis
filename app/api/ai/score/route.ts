import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { jobDescription } = body;
    
    // Placeholder for Gemini API call
    console.log('Evaluating job description against Elsa\'s CV...');
    
    // Hardcoded mock response for UI testing
    const score = Math.floor(Math.random() * 5) + 5; // 5 to 9
    
    return NextResponse.json({ 
      success: true, 
      score,
      reasoning: 'Matches Marketing/Communication skills. Good location fit.' 
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to score job' }, { status: 500 });
  }
}
