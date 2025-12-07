import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText } from 'ai';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = streamText({
      model: google("gemini-2.5-flash"),
      system: "We are TNSKILL, a smart city portal providing information about various city services such as schools, hospitals, tourist attractions, and travel options. Answer the user's queries based on the information available on our portal. If you don't know the answer, respond with 'I'm sorry, I don't have that information at the moment.'",
      messages
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Error in chatbot route:", error);
    return new Response('Internal Server Error', { status: 500 });
  }
}