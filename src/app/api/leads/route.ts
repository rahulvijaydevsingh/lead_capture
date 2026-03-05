import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { calculateLeadScore, questionnaireToJson, jsonToQuestionnaire, generateLeadNotes } from '@/lib/leadScoring';
import { getMaterials, getRecommendations } from '@/lib/products';
import type { QuestionnaireData, LeadClassification, BuyerType, Urgency, LeadStatus } from '@/types';

// GET /api/leads - Get all leads with optional filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const classification = searchParams.get('classification');
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    const where: Record<string, unknown> = {};
    if (classification) {
      where.classification = classification;
    }
    if (status) {
      where.status = status;
    }

    const leads = await db.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
    });

    const total = await db.lead.count({ where });

    // Parse questionnaire data for each lead
    const leadsWithParsedData = leads.map((lead) => ({
      ...lead,
      questionnaireData: jsonToQuestionnaire(lead.questionnaireData),
    }));

    return NextResponse.json({ leads: leadsWithParsedData, total });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}

// POST /api/leads - Create a new lead from questionnaire
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { questionnaireData, source = 'questionnaire', completionStatus = 'completed' } = body as {
      questionnaireData: Partial<QuestionnaireData>;
      source?: string;
      completionStatus?: string;
    };

    // Calculate lead score
    const score = calculateLeadScore(questionnaireData);

    // Get materials for recommendations
    const materials = await getMaterials();
    const recommendations = getRecommendations(materials, questionnaireData);
    const recommendedMaterialIds = recommendations.slice(0, 5).map((r) => r.material.id);

    // Generate notes
    const notes = generateLeadNotes(questionnaireData);

    // Create lead
    const lead = await db.lead.create({
      data: {
        name: questionnaireData.name || null,
        phone: questionnaireData.contactNumber || null,
        email: questionnaireData.email || null,
        questionnaireData: questionnaireToJson(questionnaireData),
        currentStep: 16, // Completed
        completionStatus,
        lastActivityAt: new Date(),
        moneyScore: score.money,
        authorityScore: score.authority,
        needScore: score.need,
        totalScore: score.total,
        classification: score.classification,
        buyerType: score.buyerType,
        urgency: score.urgency,
        recommendedMaterials: JSON.stringify(recommendedMaterialIds),
        notes,
        source,
      },
    });

    return NextResponse.json({
      success: true,
      lead: {
        ...lead,
        questionnaireData,
        recommendedMaterials: recommendedMaterialIds,
      },
      leadScore: score,
      recommendations: recommendations.slice(0, 6).map((r) => r.material),
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating lead:', error);
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    );
  }
}

// PUT /api/leads - Update a lead
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, notes, questionnaireData } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Lead ID is required' },
        { status: 400 }
      );
    }

    const updateData: Record<string, unknown> = {};

    if (status) {
      updateData.status = status;
    }
    if (notes !== undefined) {
      updateData.notes = notes;
    }
    if (questionnaireData) {
      updateData.questionnaireData = questionnaireToJson(questionnaireData);
      // Recalculate score if questionnaire data updated
      const score = calculateLeadScore(questionnaireData);
      updateData.moneyScore = score.money;
      updateData.authorityScore = score.authority;
      updateData.needScore = score.need;
      updateData.totalScore = score.total;
      updateData.classification = score.classification;
      updateData.buyerType = score.buyerType;
      updateData.urgency = score.urgency;
    }

    const lead = await db.lead.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ lead });
  } catch (error) {
    console.error('Error updating lead:', error);
    return NextResponse.json(
      { error: 'Failed to update lead' },
      { status: 500 }
    );
  }
}

// DELETE /api/leads - Delete a lead
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Lead ID is required' },
        { status: 400 }
      );
    }

    await db.lead.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting lead:', error);
    return NextResponse.json(
      { error: 'Failed to delete lead' },
      { status: 500 }
    );
  }
}
