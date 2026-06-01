import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { jobDetails } = body;
    
    // Placeholder for Gemini API call
    console.log('Generating custom cover letter using Gemini...');
    
    const coverLetter = `Madame, Monsieur,\n\nActuellement étudiante en Master 2 Marketing, je suis vivement intéressée par le poste de ${jobDetails.title} au sein de ${jobDetails.company}...\n\n[Généré par Gemini IA]`;
    
    return NextResponse.json({ 
      success: true, 
      coverLetter
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to generate cover letter' }, { status: 500 });
  }
}
