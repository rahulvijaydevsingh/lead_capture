import { NextRequest, NextResponse } from 'next/server';
import {
  processAgentMessage,
  createSalesAgentSession,
  getConversationHistory,
  checkMaterialAvailability,
  getPriceEstimate,
  getQuickAnswer,
} from '@/lib/ai-agent';

// GET /api/chat - Get conversation history or create session
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const sessionId = searchParams.get('sessionId');

    if (action === 'create_session') {
      const newSessionId = await createSalesAgentSession();
      return NextResponse.json({ sessionId: newSessionId });
    }

    if (action === 'history' && sessionId) {
      const history = await getConversationHistory(sessionId);
      return NextResponse.json({ history });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Error in chat GET:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}

// POST /api/chat - Send message and get AI response
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId, action } = body;

    // Handle special actions
    if (action === 'check_availability') {
      const materialName = body.materialName;
      if (!materialName) {
        return NextResponse.json(
          { error: 'Material name is required' },
          { status: 400 }
        );
      }
      const response = await checkMaterialAvailability(materialName);
      return NextResponse.json({ response });
    }

    if (action === 'price_estimate') {
      const { materialName, areaSqft } = body;
      if (!materialName || !areaSqft) {
        return NextResponse.json(
          { error: 'Material name and area are required' },
          { status: 400 }
        );
      }
      const response = await getPriceEstimate(materialName, areaSqft);
      return NextResponse.json({ response });
    }

    if (action === 'quick_answer') {
      const question = body.question;
      if (!question) {
        return NextResponse.json(
          { error: 'Question is required' },
          { status: 400 }
        );
      }
      const answer = getQuickAnswer(question);
      return NextResponse.json({ answer });
    }

    // Regular chat message
    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    // Get conversation history
    const history = await getConversationHistory(sessionId);

    // Process message with AI
    const result = await processAgentMessage(sessionId, message, history);

    return NextResponse.json({
      response: result.response,
      materialsMentioned: result.materialsMentioned,
    });
  } catch (error) {
    console.error('Error in chat POST:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
