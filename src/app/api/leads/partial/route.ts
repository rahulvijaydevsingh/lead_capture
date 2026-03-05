import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { calculateLeadScore, questionnaireToJson } from '@/lib/leadScoring';

// POST /api/leads/partial - Save or update a partial lead
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      leadId, 
      phone, 
      questionnaireData, 
      currentStep = 0,
      completionStatus = 'partial'
    } = body;

    // Validate we have at least some data
    if (!phone && !questionnaireData) {
      return NextResponse.json(
        { error: 'Phone number or questionnaire data required' },
        { status: 400 }
      );
    }

    // Extract phone from questionnaireData if not provided directly
    const phoneNumber = phone || questionnaireData?.contactNumber || null;
    
    // If we have a leadId, update existing lead
    if (leadId) {
      const existingLead = await db.lead.findUnique({
        where: { id: leadId }
      });

      if (existingLead) {
        // Merge questionnaire data
        let existingData: Record<string, unknown> = {};
        try {
          existingData = JSON.parse(existingLead.questionnaireData || '{}');
        } catch {
          existingData = {};
        }
        
        const mergedData = { ...existingData, ...questionnaireData };
        
        // Calculate new scores if we have enough data
        const score = calculateLeadScore(mergedData);
        
        const updatedLead = await db.lead.update({
          where: { id: leadId },
          data: {
            phone: phoneNumber || existingLead.phone,
            name: questionnaireData?.name || existingLead.name,
            email: questionnaireData?.email || existingLead.email,
            questionnaireData: questionnaireToJson(mergedData),
            currentStep: Math.max(currentStep, existingLead.currentStep || 0),
            completionStatus,
            lastActivityAt: new Date(),
            moneyScore: score.money,
            authorityScore: score.authority,
            needScore: score.need,
            totalScore: score.total,
            classification: score.classification,
            buyerType: score.buyerType,
            urgency: score.urgency,
          }
        });

        return NextResponse.json({
          success: true,
          lead: {
            ...updatedLead,
            questionnaireData: mergedData
          }
        });
      }
    }

    // Check if lead with this phone already exists
    if (phoneNumber) {
      const existingLead = await db.lead.findFirst({
        where: { phone: phoneNumber }
      });

      if (existingLead) {
        // Merge questionnaire data
        let existingData: Record<string, unknown> = {};
        try {
          existingData = JSON.parse(existingLead.questionnaireData || '{}');
        } catch {
          existingData = {};
        }
        
        const mergedData = { ...existingData, ...questionnaireData };
        const score = calculateLeadScore(mergedData);
        
        const updatedLead = await db.lead.update({
          where: { id: existingLead.id },
          data: {
            name: questionnaireData?.name || existingLead.name,
            email: questionnaireData?.email || existingLead.email,
            questionnaireData: questionnaireToJson(mergedData),
            currentStep: Math.max(currentStep, existingLead.currentStep || 0),
            completionStatus,
            lastActivityAt: new Date(),
            moneyScore: score.money,
            authorityScore: score.authority,
            needScore: score.need,
            totalScore: score.total,
            classification: score.classification,
            buyerType: score.buyerType,
            urgency: score.urgency,
          }
        });

        return NextResponse.json({
          success: true,
          lead: {
            ...updatedLead,
            questionnaireData: mergedData
          }
        });
      }
    }

    // Create new lead with partial data
    const score = calculateLeadScore(questionnaireData || {});
    
    const newLead = await db.lead.create({
      data: {
        phone: phoneNumber,
        name: questionnaireData?.name || null,
        email: questionnaireData?.email || null,
        questionnaireData: questionnaireToJson(questionnaireData || {}),
        currentStep,
        completionStatus,
        lastActivityAt: new Date(),
        moneyScore: score.money,
        authorityScore: score.authority,
        needScore: score.need,
        totalScore: score.total,
        classification: score.classification,
        buyerType: score.buyerType,
        urgency: score.urgency,
        source: 'questionnaire'
      }
    });

    return NextResponse.json({
      success: true,
      lead: {
        ...newLead,
        questionnaireData: questionnaireData || {}
      }
    }, { status: 201 });
  } catch (error) {
    console.error('Error saving partial lead:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to save lead';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

// PUT /api/leads/partial - Update lead completion status
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { leadId, completionStatus, questionnaireData, currentStep } = body;

    if (!leadId) {
      return NextResponse.json(
        { error: 'Lead ID is required' },
        { status: 400 }
      );
    }

    const updateData: Record<string, unknown> = {
      completionStatus,
      lastActivityAt: new Date()
    };

    if (currentStep !== undefined) {
      updateData.currentStep = currentStep;
    }

    if (questionnaireData) {
      updateData.questionnaireData = questionnaireToJson(questionnaireData);
      const score = calculateLeadScore(questionnaireData);
      updateData.moneyScore = score.money;
      updateData.authorityScore = score.authority;
      updateData.needScore = score.need;
      updateData.totalScore = score.total;
      updateData.classification = score.classification;
      updateData.buyerType = score.buyerType;
      updateData.urgency = score.urgency;
      updateData.name = questionnaireData.name;
      updateData.email = questionnaireData.email;
    }

    const lead = await db.lead.update({
      where: { id: leadId },
      data: updateData
    });

    return NextResponse.json({ success: true, lead });
  } catch (error) {
    console.error('Error updating lead:', error);
    return NextResponse.json(
      { error: 'Failed to update lead' },
      { status: 500 }
    );
  }
}
