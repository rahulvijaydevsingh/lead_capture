'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import * as XLSX from 'xlsx';
import { 
  Users, 
  Phone, 
  Mail, 
  Calendar, 
  Flame, 
  Shield, 
  Target,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Lock,
  Download,
  AlertCircle,
  UserX
} from 'lucide-react';

interface Lead {
  id: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  questionnaireData: Record<string, unknown>;
  moneyScore: number;
  authorityScore: number;
  needScore: number;
  totalScore: number;
  classification: string;
  buyerType: string;
  urgency: string;
  status: string;
  notes: string | null;
  currentStep: number;
  completionStatus: string;
  lastActivityAt: string;
  createdAt: string;
}

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminDashboard({ isOpen, onClose }: AdminDashboardProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Simple password protection (in production, use proper auth)
  const ADMIN_PASSWORD = 'maharaja2025';

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError('');
      fetchLeads();
    } else {
      setError('Invalid password');
    }
  };

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/leads');
      const data = await response.json();
      setLeads(data.leads || []);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && isOpen) {
      fetchLeads();
    }
  }, [isAuthenticated, isOpen]);

  const updateLeadStatus = async (id: string, status: string) => {
    try {
      await fetch('/api/leads', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      fetchLeads();
    } catch (error) {
      console.error('Error updating lead:', error);
    }
  };

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case 'HOT': return 'bg-red-500 text-white';
      case 'WARM': return 'bg-orange-500 text-white';
      case 'COOL': return 'bg-blue-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getCompletionStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'partial': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new': return <Flame className="w-4 h-4" />;
      case 'contacted': return <Phone className="w-4 h-4" />;
      case 'qualified': return <Target className="w-4 h-4" />;
      case 'converted': return <CheckCircle className="w-4 h-4" />;
      case 'lost': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const filteredLeads = leads.filter(lead => {
    if (filter === 'all') return true;
    if (filter === 'partial') return lead.completionStatus === 'partial';
    if (filter === 'completed') return lead.completionStatus === 'completed';
    return lead.classification === filter;
  });

  const stats = {
    total: leads.length,
    hot: leads.filter(l => l.classification === 'HOT').length,
    warm: leads.filter(l => l.classification === 'WARM').length,
    cool: leads.filter(l => l.classification === 'COOL').length,
    cold: leads.filter(l => l.classification === 'COLD').length,
    new: leads.filter(l => l.status === 'new').length,
    partial: leads.filter(l => l.completionStatus === 'partial').length,
    completed: leads.filter(l => l.completionStatus === 'completed').length,
  };

  // Export leads to Excel
  const exportToExcel = async () => {
    try {
      const response = await fetch('/api/leads/export');
      const result = await response.json();
      
      if (!response.ok) {
        alert(result.error || 'Failed to export leads');
        return;
      }

      if (!result.success) {
        alert(result.error || 'Failed to export leads');
        return;
      }

      // Handle empty data
      if (!result.data || result.data.length === 0) {
        alert('No leads to export');
        return;
      }

      // Create workbook and worksheet using xlsx
      const worksheet = XLSX.utils.json_to_sheet(result.data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Leads');
      
      // Auto-size columns
      const colWidths = Object.keys(result.data[0] || {}).map(key => ({
        wch: Math.max(key.length, ...result.data.map((row: Record<string, unknown>) => 
          String(row[key] || '').length
        ))
      }));
      worksheet['!cols'] = colWidths;
      
      // Generate Excel file and download
      XLSX.writeFile(workbook, `Maharaja_Leads_${new Date().toISOString().split('T')[0]}.xlsx`);
      
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export leads. Please check your internet connection and try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {!isAuthenticated ? (
          // Login Screen
          <div className="p-8 flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-16 h-16 bg-burgundy rounded-full flex items-center justify-center mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-burgundy mb-2">Admin Access</h2>
            <p className="text-gray-500 mb-6">Enter password to view leads</p>
            <div className="flex gap-2 w-full max-w-xs">
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                placeholder="Enter password"
                className="flex-1 px-4 py-2 border border-cream-dark rounded-lg focus:outline-none focus:border-gold"
              />
              <Button onClick={handleLogin} className="bg-burgundy hover:bg-burgundy-dark">
                Enter
              </Button>
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            <Button variant="ghost" onClick={onClose} className="mt-4">Cancel</Button>
          </div>
        ) : (
          // Dashboard
          <>
            <div className="bg-burgundy text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6" />
                <h2 className="text-xl font-serif font-bold">Lead Dashboard</h2>
                <span className="text-sm bg-white/20 px-2 py-0.5 rounded-full">{stats.total} leads</span>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={exportToExcel}
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Export Excel
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={fetchLeads}
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <RefreshCw className="w-4 h-4 mr-1" />
                  Refresh
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={onClose}
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Close
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3 p-4 bg-cream">
              <Card className="bg-white border-0 shadow">
                <CardContent className="p-3 text-center">
                  <p className="text-2xl font-bold text-burgundy">{stats.total}</p>
                  <p className="text-xs text-gray-500">Total Leads</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-0 shadow">
                <CardContent className="p-3 text-center">
                  <p className="text-2xl font-bold text-red-500">{stats.hot}</p>
                  <p className="text-xs text-gray-500">HOT 🔥</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-0 shadow">
                <CardContent className="p-3 text-center">
                  <p className="text-2xl font-bold text-orange-500">{stats.warm}</p>
                  <p className="text-xs text-gray-500">WARM</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-0 shadow">
                <CardContent className="p-3 text-center">
                  <p className="text-2xl font-bold text-amber-500">{stats.partial}</p>
                  <p className="text-xs text-gray-500">Partial</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-0 shadow">
                <CardContent className="p-3 text-center">
                  <p className="text-2xl font-bold text-green-500">{stats.completed}</p>
                  <p className="text-xs text-gray-500">Completed</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-0 shadow">
                <CardContent className="p-3 text-center">
                  <p className="text-2xl font-bold text-blue-500">{stats.new}</p>
                  <p className="text-xs text-gray-500">New</p>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <div className="px-4 py-2 border-b flex items-center gap-2 overflow-x-auto">
              <span className="text-sm text-gray-500">Filter:</span>
              {['all', 'partial', 'completed', 'HOT', 'WARM', 'COOL', 'COLD'].map(f => (
                <Button
                  key={f}
                  variant={filter === f ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter(f)}
                  className={filter === f ? 'bg-burgundy text-white' : 'border-burgundy/30 text-burgundy'}
                >
                  {f === 'all' ? 'All' : f}
                </Button>
              ))}
            </div>

            {/* Leads List */}
            <div className="overflow-y-auto max-h-[400px]">
              {loading ? (
                <div className="p-8 text-center text-gray-500">
                  <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-2" />
                  Loading leads...
                </div>
              ) : filteredLeads.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-2 opacity-30" />
                  <p>No leads found</p>
                  <p className="text-sm">Leads will appear here when customers submit the questionnaire</p>
                </div>
              ) : (
                <div className="divide-y">
                  {filteredLeads.map((lead) => (
                    <div 
                      key={lead.id}
                      className="p-4 hover:bg-cream/50 cursor-pointer transition-colors"
                      onClick={() => setSelectedLead(selectedLead?.id === lead.id ? null : lead)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge className={getClassificationColor(lead.classification)}>
                            {lead.classification}
                          </Badge>
                          <Badge variant="outline" className={getCompletionStatusColor(lead.completionStatus)}>
                            {lead.completionStatus === 'partial' ? (
                              <><UserX className="w-3 h-3 mr-1" /> Partial (Step {lead.currentStep})</>
                            ) : (
                              <><CheckCircle className="w-3 h-3 mr-1" /> Complete</>
                            )}
                          </Badge>
                          <div>
                            <p className="font-semibold text-burgundy">
                              {lead.name || 'Unknown'}
                            </p>
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                              {lead.phone && (
                                <span className="flex items-center gap-1">
                                  <Phone className="w-3 h-3" />
                                  {lead.phone}
                                </span>
                              )}
                              {lead.email && (
                                <span className="flex items-center gap-1">
                                  <Mail className="w-3 h-3" />
                                  {lead.email}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="flex items-center gap-1">
                              {getStatusIcon(lead.status)}
                              {lead.status}
                            </Badge>
                            <span className="text-xs text-gray-400">
                              {new Date(lead.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gold mt-1">
                            Score: {lead.totalScore}/100
                          </p>
                        </div>
                      </div>

                      {/* Expanded Details */}
                      <AnimatePresence>
                        {selectedLead?.id === lead.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Scores */}
                              <div>
                                <h4 className="text-sm font-semibold text-burgundy mb-2">Lead Scores (MAN)</h4>
                                <div className="grid grid-cols-3 gap-2">
                                  <div className="bg-cream p-2 rounded text-center">
                                    <p className="text-lg font-bold text-burgundy">{lead.moneyScore}</p>
                                    <p className="text-xs text-gray-500">Money</p>
                                  </div>
                                  <div className="bg-cream p-2 rounded text-center">
                                    <p className="text-lg font-bold text-burgundy">{lead.authorityScore}</p>
                                    <p className="text-xs text-gray-500">Authority</p>
                                  </div>
                                  <div className="bg-cream p-2 rounded text-center">
                                    <p className="text-lg font-bold text-burgundy">{lead.needScore}</p>
                                    <p className="text-xs text-gray-500">Need</p>
                                  </div>
                                </div>
                                <div className="mt-2 text-sm text-gray-600">
                                  <p><strong>Buyer Type:</strong> {lead.buyerType.replace('_', ' ')}</p>
                                  <p><strong>Urgency:</strong> {lead.urgency.replace('_', ' ')}</p>
                                  <p><strong>Progress:</strong> Step {lead.currentStep} of 17</p>
                                </div>
                              </div>

                              {/* Questionnaire Summary */}
                              <div>
                                <h4 className="text-sm font-semibold text-burgundy mb-2">Project Details</h4>
                                <div className="text-sm text-gray-600 space-y-1">
                                  <p><strong>Project:</strong> {String(lead.questionnaireData?.projectType || lead.questionnaireData?.location || 'N/A')}</p>
                                  <p><strong>Timeline:</strong> {String(lead.questionnaireData?.timeline || 'N/A')}</p>
                                  <p><strong>Kitchen:</strong> {String(lead.questionnaireData?.kitchenLayout || 'N/A')}</p>
                                  <p><strong>Color:</strong> {String(lead.questionnaireData?.colorPreference || 'N/A')}</p>
                                </div>
                              </div>

                              {/* Notes & Actions */}
                              <div className="md:col-span-2">
                                {lead.notes && (
                                  <div className="bg-amber-50 p-3 rounded-lg mb-3">
                                    <p className="text-sm"><strong>Notes:</strong> {lead.notes}</p>
                                  </div>
                                )}
                                <div className="flex flex-wrap gap-2">
                                  <span className="text-sm text-gray-500">Update Status:</span>
                                  {['new', 'contacted', 'qualified', 'converted', 'lost'].map(status => (
                                    <Button
                                      key={status}
                                      size="sm"
                                      variant={lead.status === status ? 'default' : 'outline'}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updateLeadStatus(lead.id, status);
                                      }}
                                      className={lead.status === status ? 'bg-burgundy text-white' : 'border-burgundy/30 text-burgundy'}
                                    >
                                      {status}
                                    </Button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
