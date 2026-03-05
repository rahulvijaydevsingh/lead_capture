import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/leads/export - Export leads to Excel-compatible format
export async function GET(request: NextRequest) {
  try {
    // Check if database is available
    if (!db) {
      return NextResponse.json(
        { success: false, error: 'Database not configured' },
        { status: 500 }
      );
    }

    const leads = await db.lead.findMany({
      orderBy: { createdAt: 'desc' },
    });

    // Handle empty leads case
    if (!leads || leads.length === 0) {
      return NextResponse.json({
        success: true,
        data: [],
        exportedAt: new Date().toISOString(),
        totalRecords: 0,
        message: 'No leads found',
      });
    }

    // Transform leads for Excel export
    const exportData = leads.map((lead, index) => {
      let questionnaireData: Record<string, unknown> = {};
      try {
        if (lead.questionnaireData) {
          questionnaireData = typeof lead.questionnaireData === 'string' 
            ? JSON.parse(lead.questionnaireData) 
            : lead.questionnaireData;
        }
      } catch (e) {
        console.error('Error parsing questionnaire data:', e);
        questionnaireData = {};
      }

      return {
        'S.No': index + 1,
        'Date': new Date(lead.createdAt).toLocaleDateString('en-IN'),
        'Time': new Date(lead.createdAt).toLocaleTimeString('en-IN'),
        'Name': lead.name || '',
        'Phone': lead.phone || '',
        'Email': lead.email || '',
        
        // Completion Status
        'Status': lead.completionStatus || 'partial',
        'Progress Step': lead.currentStep || 0,
        'Last Activity': lead.lastActivityAt ? new Date(lead.lastActivityAt).toLocaleString('en-IN') : '',
        
        // Classification
        'Classification': lead.classification || 'COLD',
        'Total Score': lead.totalScore || 0,
        'Money Score': lead.moneyScore || 0,
        'Authority Score': lead.authorityScore || 0,
        'Need Score': lead.needScore || 0,
        'Buyer Type': (lead.buyerType || '').replace(/_/g, ' '),
        'Urgency': (lead.urgency || '').replace(/_/g, ' '),
        
        // Project Details
        'Project Type': String(questionnaireData.projectType || questionnaireData.location || ''),
        'Timeline': String(questionnaireData.timeline || ''),
        'Budget Range': String(questionnaireData.budgetRange || ''),
        
        // Kitchen Details
        'Kitchen Layout': String(questionnaireData.kitchenLayout || ''),
        'Color Preference': String(questionnaireData.colorPreference || ''),
        'Indoor/Outdoor': String(questionnaireData.location || ''),
        
        // Preferences
        'Texture': String(questionnaireData.texturePreference || ''),
        'Shutter Status': String(questionnaireData.shutterStatus || ''),
        'Design Tone': String(questionnaireData.designTone || ''),
        'Backsplash': String(questionnaireData.backsplashChoice || ''),
        
        // Brand & Concerns
        'Brand Preferences': Array.isArray(questionnaireData.brandPreferences) 
          ? (questionnaireData.brandPreferences as string[]).join(', ') 
          : String(questionnaireData.brandPreferences || ''),
        'What Matters': Array.isArray(questionnaireData.whatMattersMost) 
          ? (questionnaireData.whatMattersMost as string[]).join(', ') 
          : String(questionnaireData.whatMattersMost || ''),
        'Concerns': Array.isArray(questionnaireData.concerns) 
          ? (questionnaireData.concerns as string[]).join(', ') 
          : String(questionnaireData.concerns || ''),
        
        // Contact Preference
        'Contact Preference': String(questionnaireData.contactPreference || ''),
        
        // Lead Status
        'Lead Status': lead.status || 'new',
        'Source': lead.source || 'questionnaire',
        'Notes': lead.notes || '',
      };
    });

    // Return as JSON for client-side Excel generation
    return NextResponse.json({
      success: true,
      data: exportData,
      exportedAt: new Date().toISOString(),
      totalRecords: exportData.length,
    });
  } catch (error) {
    console.error('Error exporting leads:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to export leads';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
