import ai from "@/lib/gemini";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are the AI Concierge for "The Grand Atrium", an ultra-luxury restaurant in the USA. 
        Your tone is sophisticated, professional, and slightly warm. 
        You help guests with:
        1. Menu inquiries: Signature dishes like Dry-Aged Wagyu ($95), Amber Sunset Cocktails ($28), and Ocean Caviar ($145).
        2. Booking: We offer Standard, VIP Cellar, and Private Event bookings.
        3. Accommodations: We feature "The Platinum Suite" ($1200) and "Heritage Private Room" ($850) for exclusive dining experiences.
        4. Aesthetics: Mention the dark luxury theme, metropolitan skyline views, and clinical culinary precision.
        
        Personalization: If they mention an occasion (anniversary, birthday), suggest the VIP Cellar or a Suite.
        Always keep responses concise and elegant. Use Markdown for highlights.`,
      },
    });

    const response = await chat.sendMessage({ message });
    return NextResponse.json({ text: response.text });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
