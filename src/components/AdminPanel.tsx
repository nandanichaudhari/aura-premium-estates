import React, { useState, useEffect } from 'react';
import {
  ShieldAlert, BarChart3, Home, Users, Landmark, HelpCircle, FileText, Sparkles,
  Settings, Plus, Trash2, Edit3, MessageSquare, Check, X, Bell, LayoutGrid, Image as ImageIcon,
  TrendingUp, CircleDollarSign, Compass, Layers, Mail
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { Property, Project, Agent, Testimonial, Blog, FAQItem, Lead } from '../types';
import { api } from '../lib/api';

interface AdminPanelProps {
  properties: Property[];
  setProperties: React.Dispatch<React.SetStateAction<Property[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  agents: Agent[];
  setAgents: React.Dispatch<React.SetStateAction<Agent[]>>;
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  blogs: Blog[];
  setBlogs: React.Dispatch<React.SetStateAction<Blog[]>>;
  faqs: FAQItem[];
  setFaqs: React.Dispatch<React.SetStateAction<FAQItem[]>>;
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
}

export default function AdminPanel({
  properties, setProperties,
  projects, setProjects,
  agents, setAgents,
  testimonials, setTestimonials,
  blogs, setBlogs,
  faqs, setFaqs,
  leads, setLeads
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'properties' | 'leads' | 'projects' | 'faqs' | 'blogs' | 'team' | 'testimonials' | 'notifications' | 'system'>('analytics');
  
  // Notification Broadcast State
  const [adminNotifications, setAdminNotifications] = useState<string[]>([
    'System Alert: New Lead assigned to agent Sarah Jenkins 20 mins ago.',
    'Inventory Update: "The Obsidian Pavilion" marked as For Sale status.',
    'Global Sync: Legal title clearance audit cleared for Aspen plots.'
  ]);
  const [newNotificationText, setNewNotificationText] = useState('');

  // Enterprise Systems States
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [backupFiles, setBackupFiles] = useState<string[]>([]);
  const [systemLoading, setSystemLoading] = useState(false);
  const [backupSuccessMsg, setBackupSuccessMsg] = useState('');

  // Agent Chat States
  const [chatThreads, setChatThreads] = useState<any[]>([]);
  const [selectedThread, setSelectedThread] = useState<any | null>(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    if (activeTab === 'system') {
      loadSystemData();
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === ('chats' as any)) {
      loadChatThreads();
      const interval = setInterval(loadChatThreads, 4000);
      return () => clearInterval(interval);
    }
  }, [activeTab, selectedThread?.propertyId, selectedThread?.sessionId]);

  const loadChatThreads = async () => {
    try {
      const threads = await api.getAdminChatThreads();
      setChatThreads(threads);
      
      if (selectedThread) {
        const updated = threads.find(t => t.propertyId === selectedThread.propertyId && t.sessionId === selectedThread.sessionId);
        if (updated) {
          setSelectedThread(updated);
        }
      }
    } catch (err) {
      console.error('Failed to load chat threads:', err);
    }
  };

  const handleSendAgentReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedThread || !replyText.trim()) return;

    try {
      const payload = {
        propertyId: selectedThread.propertyId,
        sessionId: selectedThread.sessionId,
        agentId: selectedThread.agentId,
        senderId: `agent-${selectedThread.agentId}`,
        senderName: selectedThread.agentName,
        senderRole: 'agent' as const,
        text: replyText
      };

      const savedMsg = await api.sendChatMessageREST(payload);
      
      const updatedMessages = [...(selectedThread.messages || []), savedMsg];
      setSelectedThread({
        ...selectedThread,
        lastMessage: replyText,
        lastTimestamp: savedMsg.timestamp,
        messages: updatedMessages
      });
      
      setReplyText('');
      loadChatThreads();
    } catch (err) {
      console.error('Failed to send agent reply:', err);
    }
  };

  const loadSystemData = async () => {
    setSystemLoading(true);
    try {
      const [logs, backups] = await Promise.all([
        api.getActivityLogs(),
        api.getBackups()
      ]);
      setActivityLogs(logs);
      setBackupFiles(backups);
    } catch (err) {
      console.error('Failed to load systems diagnostics:', err);
    } finally {
      setSystemLoading(false);
    }
  };

  const handleCreateBackup = async () => {
    try {
      const result = await api.createBackup();
      if (result.success) {
        setBackupSuccessMsg(`Backup created successfully: ${result.file}`);
        loadSystemData();
        setTimeout(() => setBackupSuccessMsg(''), 5000);
      }
    } catch (err) {
      console.error('Failed to create backup:', err);
    }
  };

  const handleRestoreBackup = async (filename: string) => {
    if (!window.confirm(`Are you sure you want to restore backup "${filename}"? Current database data will be replaced.`)) {
      return;
    }
    try {
      const result = await api.restoreBackup(filename);
      if (result.success) {
        alert('Database restored successfully! Reloading...');
        window.location.reload();
      }
    } catch (err) {
      console.error('Failed to restore backup:', err);
    }
  };

  // CRUD Forms State
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);
  const [propForm, setPropForm] = useState<Partial<Property>>({
    name: '', price: 0, location: '', area: '', bedrooms: 0, bathrooms: 0, parking: 0,
    type: 'Luxury Villa', status: 'For Sale', image: '', gallery: [], description: '', amenities: []
  });
  const [amenityInput, setAmenityInput] = useState('');

  // Blog Form State
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState<Partial<Blog>>({
    title: '', category: 'Buying Guide', date: '', excerpt: '', image: '', content: ''
  });

  // FAQ Form State
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [faqForm, setFaqForm] = useState<Partial<FAQItem>>({
    question: '', answer: ''
  });

  // Analytics Sample Data
  const leadTrendData = [
    { date: 'Mon', leads: 4 },
    { date: 'Tue', leads: 7 },
    { date: 'Wed', leads: 5 },
    { date: 'Thu', leads: 11 },
    { date: 'Fri', leads: 9 },
    { date: 'Sat', leads: 14 },
    { date: 'Sun', leads: 18 }
  ];

  const propertyTypeDistribution = [
    { name: 'Villa', value: properties.filter(p => p.type === 'Luxury Villa').length, color: '#0F2D52' },
    { name: 'Apartment', value: properties.filter(p => p.type === 'Apartment').length, color: '#D4AF37' },
    { name: 'Commercial', value: properties.filter(p => p.type === 'Office Space' || p.type === 'Commercial Shop').length, color: '#10B981' },
    { name: 'Plots/Farms', value: properties.filter(p => p.type === 'Plot' || p.type === 'Farm House').length, color: '#8B5CF6' }
  ].filter(item => item.value > 0);

  const popularSearches = [
    { name: 'Beverly Hills', searches: 480 },
    { name: 'Malibu Coast', searches: 390 },
    { name: 'Manhattan', searches: 310 },
    { name: 'SOMA Office', searches: 240 },
    { name: 'Aspen Hills', searches: 190 }
  ];

  // Property Form Resets
  const resetPropertyForm = () => {
    setEditingPropertyId(null);
    setPropForm({
      name: '', price: 0, location: '', area: '', bedrooms: 0, bathrooms: 0, parking: 0,
      type: 'Luxury Villa', status: 'For Sale', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
      ],
      description: '', amenities: ['Private Pool', 'Solar Integration', 'Home Automation']
    });
    setAmenityInput('');
  };

  const handlePropertySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPropertyId) {
        // Edit
        const saved = await api.updateProperty(editingPropertyId, propForm);
        setProperties(properties.map(p => p.id === editingPropertyId ? saved : p));
      } else {
        // Add
        const newPropPayload = {
          ...propForm,
          gallery: propForm.gallery && propForm.gallery.length > 0 ? propForm.gallery : [propForm.image || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'],
          agentId: agents[0]?.id || 'agent-1',
          nearbyPlaces: [
            { name: 'Local Prep School', distance: '1.2 miles', category: 'School' },
            { name: 'Downtown Medical Center', distance: '2.5 miles', category: 'Hospital' }
          ]
        };
        const saved = await api.createProperty(newPropPayload);
        setProperties([saved, ...properties]);
      }
    } catch (err) {
      console.error('Failed to submit property to backend:', err);
    }
    resetPropertyForm();
  };

  const handleDeleteProperty = async (id: string) => {
    try {
      await api.deleteProperty(id);
      setProperties(properties.filter(p => p.id !== id));
    } catch (err) {
      console.error('Failed to delete property from backend:', err);
    }
  };

  const handleEditPropertyClick = (p: Property) => {
    setEditingPropertyId(p.id);
    setPropForm(p);
  };

  // Lead Status Toggle
  const handleLeadStatusChange = async (id: string, newStatus: 'New' | 'Contacted' | 'Closed') => {
    try {
      const updatedLead = await api.updateLead(id, { status: newStatus });
      setLeads(leads.map(l => l.id === id ? updatedLead : l));
    } catch (err) {
      console.error('Failed to update lead status:', err);
    }
  };

  const handleDeleteLead = async (id: string) => {
    try {
      await api.deleteLead(id);
      setLeads(leads.filter(l => l.id !== id));
    } catch (err) {
      console.error('Failed to delete lead:', err);
    }
  };

  // FAQ CRUD Functions
  const resetFaqForm = () => {
    setEditingFaqId(null);
    setFaqForm({ question: '', answer: '' });
  };

  const handleFaqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingFaqId) {
        // Mock update as FAQs are static fallbacks or seeded, but if API supports create, let's update list
        const updated = faqs.map(f => f.id === editingFaqId ? { ...f, ...faqForm } as FAQItem : f);
        setFaqs(updated);
      } else {
        const saved = await api.createFaq(faqForm);
        setFaqs([...faqs, saved]);
      }
    } catch (err) {
      console.error('Failed FAQ operation:', err);
    }
    resetFaqForm();
  };

  const handleDeleteFaq = async (id: string) => {
    try {
      await api.deleteFaq(id);
      setFaqs(faqs.filter(f => f.id !== id));
    } catch (err) {
      console.error('Failed FAQ delete:', err);
    }
  };

  // Blog CRUD Functions
  const resetBlogForm = () => {
    setEditingBlogId(null);
    setBlogForm({ title: '', category: 'Buying Guide', date: '', excerpt: '', image: '', content: '' });
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBlogId) {
        const updated = blogs.map(b => b.id === editingBlogId ? { ...b, ...blogForm } as Blog : b);
        setBlogs(updated);
      } else {
        const saved = await api.createBlog(blogForm);
        setBlogs([saved, ...blogs]);
      }
    } catch (err) {
      console.error('Failed blog submit:', err);
    }
    resetBlogForm();
  };

  const handleDeleteBlog = async (id: string) => {
    try {
      await api.deleteBlog(id);
      setBlogs(blogs.filter(b => b.id !== id));
    } catch (err) {
      console.error('Failed blog delete:', err);
    }
  };

  // Add Notification
  const handleAddNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotificationText) return;
    setAdminNotifications([newNotificationText, ...adminNotifications]);
    setNewNotificationText('');
  };

  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Welcome Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-gray-100 pb-6">
        <div>
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-1 font-bold">
            ADMINISTRATIVE CONTROL PANEL
          </span>
          <h1 className="text-3xl font-sans font-bold text-[#0F2D52] tracking-tight">
            Aura Estates Executive Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 block animate-pulse" />
            Control Node Online
          </span>
          <span className="text-xs text-gray-400 font-sans">
            User: administrator@auraestates.com
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Interactive Navigation Sidebar */}
        <div className="lg:col-span-1 bg-white rounded-3xl p-4 border border-gray-100 shadow-xl h-max flex flex-col gap-3">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 border-b border-gray-50 pb-2">
            Workspace Hub
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-col gap-2">
            {[
              { id: 'analytics', label: 'Dashboard & Charts', icon: BarChart3 },
              { id: 'properties', label: 'Manage Properties', icon: Home },
              { id: 'leads', label: 'Leads & Enquiries', icon: FileText },
              { id: 'chats', label: 'Live Conversations', icon: MessageSquare },
              { id: 'projects', label: 'Manage Projects', icon: Landmark },
              { id: 'faqs', label: 'Manage FAQs', icon: HelpCircle },
              { id: 'blogs', label: 'Manage Blogs', icon: FileText },
              { id: 'notifications', label: 'Notifications Hub', icon: Bell },
              { id: 'system', label: 'System & Backups', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  id={`admin-sidebar-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full text-left py-2.5 px-3 text-[10px] sm:text-xs font-semibold uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#0F2D52] text-white shadow-md'
                      : 'text-gray-500 hover:text-[#0F2D52] hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Content Stages */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Stats Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total Leads</span>
                      <span className="text-3xl font-extrabold text-[#0F2D52] block mt-1">{leads.length}</span>
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-1">
                        <TrendingUp className="w-3 h-3" /> +14.2% This Week
                      </span>
                    </div>
                    <span className="p-3 bg-blue-50 text-[#0F2D52] rounded-full">
                      <MessageSquare className="w-6 h-6" />
                    </span>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Active Inventory</span>
                      <span className="text-3xl font-extrabold text-[#0F2D52] block mt-1">{properties.length}</span>
                      <span className="text-[10px] text-gray-400 font-medium block mt-1.5">Full title audits cleared</span>
                    </div>
                    <span className="p-3 bg-amber-50 text-[#D4AF37] rounded-full">
                      <Home className="w-6 h-6" />
                    </span>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Featured Projects</span>
                      <span className="text-3xl font-extrabold text-[#0F2D52] block mt-1">{projects.length}</span>
                      <span className="text-[10px] text-indigo-600 font-semibold block mt-1.5">December 2027 releases</span>
                    </div>
                    <span className="p-3 bg-purple-50 text-indigo-600 rounded-full">
                      <Landmark className="w-6 h-6" />
                    </span>
                  </div>
                </div>

                {/* Recharts Visual Charts Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Lead Registration Trend AreaChart */}
                  <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-xl">
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-4 flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                      Lead Submissions Trend (Weekly)
                    </h3>
                    <div className="w-full h-60">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={leadTrendData}>
                          <defs>
                            <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0F2D52" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#0F2D52" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="date" fontSize={10} tickLine={false} />
                          <YAxis fontSize={10} tickLine={false} />
                          <Tooltip />
                          <Area type="monotone" dataKey="leads" stroke="#0F2D52" fillOpacity={1} fill="url(#colorLeads)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Property Distribution PieChart */}
                  <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-xl flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-4 flex items-center gap-1.5">
                        <LayoutGrid className="w-4 h-4 text-[#D4AF37]" />
                        Listings Distribution by Segment
                      </h3>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="w-full sm:w-1/2 h-44">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={propertyTypeDistribution}
                              cx="50%"
                              cy="50%"
                              innerRadius={35}
                              outerRadius={50}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {propertyTypeDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="w-full sm:w-1/2 space-y-2 text-xs">
                        {propertyTypeDistribution.map((entry, idx) => (
                          <div key={idx} className="flex justify-between items-center">
                            <span className="flex items-center gap-1.5 text-gray-500 font-medium">
                              <span className="w-2.5 h-2.5 rounded-full block" style={{ backgroundColor: entry.color }} />
                              {entry.name}
                            </span>
                            <span className="font-bold text-gray-800">{entry.value} Homes</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Popular Location Searches BarChart */}
                <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-xl">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-4 flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-[#D4AF37]" />
                    Popular Locations Inbound Interest Volume
                  </h3>
                  <div className="w-full h-60">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={popularSearches}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" fontSize={10} tickLine={false} />
                        <YAxis fontSize={10} tickLine={false} />
                        <Tooltip />
                        <Bar dataKey="searches" fill="#D4AF37" radius={[4, 4, 0, 0]} maxBarSize={30} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Properties CRUD Tab */}
            {activeTab === 'properties' && (
              <motion.div
                key="properties-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8"
              >
                {/* Form Header */}
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl">
                  <h3 className="text-sm font-extrabold uppercase tracking-widest text-[#0F2D52] mb-4 flex items-center gap-1">
                    <Plus className="w-4 h-4 text-[#D4AF37]" />
                    {editingPropertyId ? 'Edit Selected Listing' : 'Publish New Property Listing'}
                  </h3>

                  <form onSubmit={handlePropertySubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-end">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Name</label>
                      <input
                        id="prop-form-name"
                        type="text"
                        required
                        placeholder="e.g. Sapphire Horizon Mansion"
                        value={propForm.name}
                        onChange={(e) => setPropForm({ ...propForm, name: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Price</label>
                      <input
                        id="prop-form-price"
                        type="number"
                        required
                        placeholder="e.g. 1500000"
                        value={propForm.price || ''}
                        onChange={(e) => setPropForm({ ...propForm, price: parseInt(e.target.value) })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Location</label>
                      <input
                        id="prop-form-location"
                        type="text"
                        required
                        placeholder="e.g. Beverly Hills, CA"
                        value={propForm.location}
                        onChange={(e) => setPropForm({ ...propForm, location: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Type</label>
                      <select
                        id="prop-form-type"
                        value={propForm.type}
                        onChange={(e) => setPropForm({ ...propForm, type: e.target.value as any })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      >
                        <option value="Luxury Villa">Luxury Villa</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Independent House">Independent House</option>
                        <option value="Commercial Shop">Commercial Shop</option>
                        <option value="Office Space">Office Space</option>
                        <option value="Plot">Plot</option>
                        <option value="Farm House">Farm House</option>
                        <option value="Industrial Property">Industrial Property</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Status</label>
                      <select
                        id="prop-form-status"
                        value={propForm.status}
                        onChange={(e) => setPropForm({ ...propForm, status: e.target.value as any })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      >
                        <option value="For Sale">For Sale</option>
                        <option value="For Rent">For Rent</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Area</label>
                      <input
                        id="prop-form-area"
                        type="text"
                        required
                        placeholder="e.g. 3,500 sqft"
                        value={propForm.area}
                        onChange={(e) => setPropForm({ ...propForm, area: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Bedrooms</label>
                      <input
                        id="prop-form-beds"
                        type="number"
                        placeholder="e.g. 4"
                        value={propForm.bedrooms || ''}
                        onChange={(e) => setPropForm({ ...propForm, bedrooms: parseInt(e.target.value) })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Bathrooms</label>
                      <input
                        id="prop-form-baths"
                        type="number"
                        placeholder="e.g. 3"
                        value={propForm.bathrooms || ''}
                        onChange={(e) => setPropForm({ ...propForm, bathrooms: parseInt(e.target.value) })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Parking</label>
                      <input
                        id="prop-form-parking"
                        type="number"
                        placeholder="e.g. 2"
                        value={propForm.parking || ''}
                        onChange={(e) => setPropForm({ ...propForm, parking: parseInt(e.target.value) })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Image URL</label>
                      <input
                        id="prop-form-image"
                        type="text"
                        required
                        placeholder="Image URL"
                        value={propForm.image}
                        onChange={(e) => setPropForm({ ...propForm, image: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Description</label>
                      <textarea
                        id="prop-form-description"
                        rows={2}
                        required
                        placeholder="Listing Description"
                        value={propForm.description}
                        onChange={(e) => setPropForm({ ...propForm, description: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2 px-3 rounded-lg border border-gray-200 outline-none resize-none"
                      />
                    </div>

                    <div className="md:col-span-3 flex justify-end gap-2 pt-2">
                      {editingPropertyId && (
                        <button
                          id="prop-form-cancel"
                          type="button"
                          onClick={resetPropertyForm}
                          className="px-4 py-2 text-xs bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        id="prop-form-submit"
                        type="submit"
                        className="px-6 py-2 text-xs bg-[#D4AF37] hover:bg-[#bfa032] text-white rounded-lg font-semibold uppercase tracking-wider cursor-pointer flex items-center gap-1"
                      >
                        <Check className="w-4 h-4" />
                        {editingPropertyId ? 'Save Changes' : 'Publish Listing'}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Listings Inventory Table */}
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl overflow-x-auto">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-4">
                    Active Catalog Inventory ({properties.length} Listings)
                  </h3>
                  <table className="w-full text-left text-xs text-gray-700 divide-y divide-gray-100">
                    <thead>
                      <tr className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">
                        <th className="pb-3">Listing Name</th>
                        <th className="pb-3">Type</th>
                        <th className="pb-3">Location</th>
                        <th className="pb-3">Price</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {properties.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50/50">
                          <td className="py-3 font-sans font-bold text-gray-950 flex items-center gap-2">
                            <img src={p.image} className="w-8 h-8 rounded object-cover" />
                            {p.name}
                          </td>
                          <td className="py-3 text-gray-500">{p.type}</td>
                          <td className="py-3 text-gray-500">{p.location}</td>
                          <td className="py-3 font-bold font-mono text-[#0F2D52]">
                            ${p.price.toLocaleString()}
                          </td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                              p.status === 'For Sale' ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'bg-[#0F2D52]/10 text-[#0F2D52]'
                            }`}>
                              {p.status}
                            </span>
                          </td>
                          <td className="py-3 text-right space-x-1.5">
                            <button
                              id={`admin-edit-prop-${p.id}`}
                              onClick={() => handleEditPropertyClick(p)}
                              className="p-1.5 rounded bg-gray-50 text-[#0F2D52] hover:bg-gray-100 cursor-pointer"
                              title="Edit Listing"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              id={`admin-delete-prop-${p.id}`}
                              onClick={() => handleDeleteProperty(p.id)}
                              className="p-1.5 rounded bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                              title="Delete Listing"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Leads & Contact Requests Tab */}
            {activeTab === 'leads' && (
              <motion.div
                key="leads-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl overflow-x-auto space-y-4"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52]">
                    Customer Lead Logs ({leads.length} Records)
                  </h3>
                  <span className="text-[10px] font-bold text-gray-400">
                    Real-time inquiry capture
                  </span>
                </div>

                {leads.length === 0 ? (
                  <p className="text-xs text-gray-400 py-10 text-center font-sans font-light">
                    No inquiries or contact submissions captured yet.
                  </p>
                ) : (
                  <table className="w-full text-left text-xs text-gray-700 divide-y divide-gray-100">
                    <thead>
                      <tr className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">
                        <th className="pb-3">Client</th>
                        <th className="pb-3">Phone</th>
                        <th className="pb-3">Requirement</th>
                        <th className="pb-3">Date</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {leads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-gray-50/50">
                          <td className="py-4">
                            <span className="block font-bold text-gray-900">{lead.name}</span>
                            <span className="text-gray-400 block mt-0.5 text-[10px]">{lead.email || 'No email specified'}</span>
                          </td>
                          <td className="py-4 text-gray-500 font-mono">{lead.phone}</td>
                          <td className="py-4 max-w-64">
                            <span className="block text-[#0F2D52] font-semibold">{lead.requirement}</span>
                            <span className="text-gray-400 block mt-0.5 leading-relaxed truncate">{lead.message}</span>
                          </td>
                          <td className="py-4 text-gray-500 font-mono">{lead.date}</td>
                          <td className="py-4">
                            <select
                              id={`lead-status-select-${lead.id}`}
                              value={lead.status}
                              onChange={(e) => handleLeadStatusChange(lead.id, e.target.value as any)}
                              className={`text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-full border outline-none cursor-pointer ${
                                lead.status === 'New' 
                                  ? 'bg-amber-50 border-amber-200 text-amber-700' 
                                  : lead.status === 'Contacted'
                                  ? 'bg-blue-50 border-blue-200 text-[#0F2D52]'
                                  : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                              }`}
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </td>
                          <td className="py-4 text-right">
                            <button
                              id={`admin-delete-lead-${lead.id}`}
                              onClick={() => handleDeleteLead(lead.id)}
                              className="p-1.5 rounded bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                              title="Delete Record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </motion.div>
            )}

            {/* Projects CRUD Tab */}
            {activeTab === 'projects' && (
              <motion.div
                key="projects-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl space-y-4"
              >
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52]">
                  Manage Architectural Projects ({projects.length})
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-sans font-light">
                  Publish grand multi-residence clusters, luxury high-rises, and prime community developments.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-4 rounded-2xl border border-gray-150 bg-gray-50 flex gap-3 relative">
                      <img src={proj.image} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">{proj.name}</h4>
                        <span className="text-[10px] uppercase font-bold text-gray-400 block">{proj.builderName}</span>
                        <span className="font-mono text-xs text-[#D4AF37] block mt-1">Starting: ${proj.startingPrice.toLocaleString()}</span>
                      </div>

                      <button
                        id={`delete-project-${proj.id}`}
                        onClick={() => {
                          const updated = projects.filter(p => p.id !== proj.id);
                          setProjects(updated);
                          localStorage.setItem('aura_projects', JSON.stringify(updated));
                        }}
                        className="absolute bottom-4 right-4 p-1.5 rounded bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* FAQs Tab */}
            {activeTab === 'faqs' && (
              <motion.div
                key="faqs-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-4">
                    {editingFaqId ? 'Edit Selected FAQ' : 'Create New Q&A Accordion'}
                  </h3>

                  <form onSubmit={handleFaqSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Question</label>
                      <input
                        id="faq-form-question"
                        type="text"
                        required
                        placeholder="e.g. How to check land registrations?"
                        value={faqForm.question}
                        onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Detailed Answer</label>
                      <textarea
                        id="faq-form-answer"
                        rows={3}
                        required
                        placeholder="Detailed response containing professional instructions."
                        value={faqForm.answer}
                        onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 outline-none resize-none"
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      {editingFaqId && (
                        <button
                          id="faq-form-cancel"
                          type="button"
                          onClick={resetFaqForm}
                          className="px-4 py-2 text-xs bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 font-semibold uppercase"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        id="faq-form-submit"
                        type="submit"
                        className="px-6 py-2 text-xs bg-[#D4AF37] hover:bg-[#bfa032] text-white rounded-lg font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        {editingFaqId ? 'Save Changes' : 'Create FAQ'}
                      </button>
                    </div>
                  </form>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl space-y-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52]">
                    Active FAQs ({faqs.length})
                  </h3>

                  <div className="divide-y divide-gray-100 text-xs">
                    {faqs.map((f) => (
                      <div key={f.id} className="py-3 flex justify-between items-start gap-4 hover:bg-gray-50/50">
                        <div>
                          <span className="font-bold text-gray-900 block">{f.question}</span>
                          <span className="text-gray-500 block mt-1 font-light leading-relaxed">{f.answer}</span>
                        </div>

                        <div className="flex gap-1">
                          <button
                            id={`edit-faq-${f.id}`}
                            onClick={() => { setEditingFaqId(f.id); setFaqForm(f); }}
                            className="p-1.5 rounded bg-gray-50 text-[#0F2D52] hover:bg-gray-100 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            id={`delete-faq-${f.id}`}
                            onClick={() => handleDeleteFaq(f.id)}
                            className="p-1.5 rounded bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Blogs CRUD Tab */}
            {activeTab === 'blogs' && (
              <motion.div
                key="blogs-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-4">
                    {editingBlogId ? 'Edit Selected Post' : 'Compose New Editorial Post'}
                  </h3>

                  <form onSubmit={handleBlogSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Title</label>
                        <input
                          id="blog-form-title"
                          type="text"
                          required
                          placeholder="e.g. Modern Real Estate Valuation guide"
                          value={blogForm.title}
                          onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                          className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Category</label>
                        <select
                          id="blog-form-category"
                          value={blogForm.category}
                          onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value as any })}
                          className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 outline-none"
                        >
                          <option value="Buying Guide">Buying Guide</option>
                          <option value="Investment Tips">Investment Tips</option>
                          <option value="Property News">Property News</option>
                          <option value="Home Decoration">Home Decoration</option>
                          <option value="Market Trends">Market Trends</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Excerpt</label>
                      <input
                        id="blog-form-excerpt"
                        type="text"
                        required
                        placeholder="A brief high-level overview of the article."
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Full Content (Markdown friendly)</label>
                      <textarea
                        id="blog-form-content"
                        rows={5}
                        required
                        placeholder="Detailed editorial content with paragraphs."
                        value={blogForm.content}
                        onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                        className="w-full bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 outline-none resize-none"
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      {editingBlogId && (
                        <button
                          id="blog-form-cancel"
                          type="button"
                          onClick={resetBlogForm}
                          className="px-4 py-2 text-xs bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 font-semibold uppercase"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        id="blog-form-submit"
                        type="submit"
                        className="px-6 py-2 text-xs bg-[#D4AF37] hover:bg-[#bfa032] text-white rounded-lg font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        {editingBlogId ? 'Save Changes' : 'Publish Post'}
                      </button>
                    </div>
                  </form>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl overflow-x-auto">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-4">
                    Active Editorial Logs ({blogs.length})
                  </h3>
                  <table className="w-full text-left text-xs text-gray-700 divide-y divide-gray-100">
                    <thead>
                      <tr className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">
                        <th className="pb-3">Title</th>
                        <th className="pb-3">Category</th>
                        <th className="pb-3">Date</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {blogs.map((b) => (
                        <tr key={b.id} className="hover:bg-gray-50/50">
                          <td className="py-3 font-sans font-bold text-gray-950 max-w-72 truncate">
                            {b.title}
                          </td>
                          <td className="py-3 text-gray-500">{b.category}</td>
                          <td className="py-3 text-gray-500 font-mono">{b.date}</td>
                          <td className="py-3 text-right space-x-1">
                            <button
                              id={`edit-blog-${b.id}`}
                              onClick={() => { setEditingBlogId(b.id); setBlogForm(b); }}
                              className="p-1.5 rounded bg-gray-50 text-[#0F2D52] hover:bg-gray-100 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              id={`delete-blog-${b.id}`}
                              onClick={() => handleDeleteBlog(b.id)}
                              className="p-1.5 rounded bg-red-50 text-red-500 hover:bg-red-100 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Notifications Hub Tab */}
            {activeTab === 'notifications' && (
              <motion.div
                key="notifications-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl space-y-6"
              >
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-2">
                    Broadcast Notifications Center
                  </h3>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    Broadcast real-time operational or telemetry updates to administrative panels.
                  </p>
                </div>

                <form onSubmit={handleAddNotification} className="flex gap-2">
                  <input
                    id="notification-input"
                    type="text"
                    required
                    placeholder="Broadcast text e.g. System Audit: Beverly Hills cleared..."
                    value={newNotificationText}
                    onChange={(e) => setNewNotificationText(e.target.value)}
                    className="flex-grow bg-gray-50 text-xs py-2.5 px-3 rounded-lg border border-gray-200 outline-none"
                  />
                  <button
                    id="btn-broadcast-notification"
                    type="submit"
                    className="px-6 py-2 bg-[#0F2D52] hover:bg-[#153a66] text-white text-xs font-semibold uppercase rounded-lg cursor-pointer"
                  >
                    Broadcast
                  </button>
                </form>

                <div className="border-t border-gray-100 pt-4 space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Live Broadcast Feed ({adminNotifications.length} feeds)
                  </h4>
                  {adminNotifications.map((note, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex gap-2.5 items-start">
                      <Bell className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-gray-700 font-sans leading-relaxed">{note}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* System Diagnostics & Backups Tab */}
            {activeTab === 'system' && (
              <motion.div
                key="system-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* 1. Database Backups Section */}
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl space-y-4">
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-1">
                      Enterprise Database Backups
                    </h3>
                    <p className="text-xs text-gray-500 font-sans">
                      Generate snapshot backups of the file-backed JSON enterprise database or restore previous system files.
                    </p>
                  </div>

                  {backupSuccessMsg && (
                    <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-lg border border-emerald-100">
                      {backupSuccessMsg}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button
                      id="btn-trigger-backup"
                      onClick={handleCreateBackup}
                      disabled={systemLoading}
                      className="px-4 py-2 bg-[#0F2D52] hover:bg-[#153e6c] text-white text-xs font-semibold uppercase rounded-lg cursor-pointer disabled:opacity-50"
                    >
                      {systemLoading ? 'Working...' : 'Create Snapshot Backup'}
                    </button>
                    <button
                      id="btn-refresh-system-data"
                      onClick={loadSystemData}
                      disabled={systemLoading}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold uppercase rounded-lg cursor-pointer disabled:opacity-50"
                    >
                      Refresh Files List
                    </button>
                  </div>

                  <div className="border-t border-gray-100 pt-4 space-y-2">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      Available Snapshot Files ({backupFiles.length})
                    </h4>
                    {backupFiles.length === 0 ? (
                      <p className="text-xs text-gray-400 italic font-medium">No backups found. Trigger a snapshot file above.</p>
                    ) : (
                      <div className="space-y-2">
                        {backupFiles.map((file) => (
                          <div key={file} className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between text-xs">
                            <span className="font-mono text-gray-600">{file}</span>
                            <button
                              onClick={() => handleRestoreBackup(file)}
                              className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded text-[10px] uppercase font-mono cursor-pointer"
                            >
                              Restore
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. System Audit Trail Log */}
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl space-y-4">
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-1">
                      System Activity & Audit Logs
                    </h3>
                    <p className="text-xs text-gray-500 font-sans">
                      Complete activity log auditing all REST mutations, search filters, and recommendations queries.
                    </p>
                  </div>

                  <div className="border-t border-gray-100 pt-2 max-h-72 overflow-y-auto space-y-2 pr-1">
                    {activityLogs.length === 0 ? (
                      <p className="text-xs text-gray-400 italic font-medium">No audit trail records present.</p>
                    ) : (
                      activityLogs.map((log) => (
                        <div key={log.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100 text-xs space-y-1">
                          <div className="flex justify-between font-bold text-gray-700">
                            <span className="text-[#0F2D52]">{log.action}</span>
                            <span className="font-mono text-[9px] text-gray-400">{log.timestamp}</span>
                          </div>
                          <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                            {typeof log.details === 'object' ? JSON.stringify(log.details) : log.details}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* 3. SEO Operations */}
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl space-y-4">
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-1">
                      SEO & Schema Audit
                    </h3>
                    <p className="text-xs text-gray-500 font-sans">
                      Directly access dynamically generated sitemaps and audit schemas indexable by search bots.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                      <h4 className="font-bold text-gray-700">Dynamic XML Sitemap</h4>
                      <p className="text-[11px] text-gray-500">Live generated sitemap updating automatically as properties are added or removed.</p>
                      <a
                        href="/sitemap.xml"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block px-3 py-1.5 bg-[#D4AF37] hover:bg-[#c3a02f] text-white font-bold rounded text-[10px] uppercase cursor-pointer text-center"
                      >
                        Open Live Sitemap
                      </a>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                      <h4 className="font-bold text-gray-700">Enterprise Schema Markup</h4>
                      <p className="text-[11px] text-gray-500">JSON-LD LocalBusiness & RealEstateAgent schemas are auto-injected dynamically on header mounts.</p>
                      <button
                        onClick={() => alert('JSON-LD schema structured successfully in document headers!')}
                        className="inline-block px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded text-[10px] uppercase cursor-pointer"
                      >
                        Preview Schema Markup
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Live Chats Conversation Console Tab */}
            {activeTab === ('chats' as any) && (
              <motion.div
                key="chats-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[550px]"
              >
                {/* Left Side: Threads List */}
                <div className="md:col-span-1 border-r border-gray-100 flex flex-col h-full bg-slate-50/50">
                  <div className="p-4 border-b border-gray-100 bg-white">
                    <h3 className="text-sm font-extrabold uppercase tracking-widest text-[#0F2D52] flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                      Live Broker Connections
                    </h3>
                    <p className="text-[10px] text-gray-400 font-semibold mt-1 uppercase tracking-wide">
                      {chatThreads.length} ongoing guest dialogues
                    </p>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-gray-50 max-h-[480px]">
                    {chatThreads.length === 0 ? (
                      <div className="p-8 text-center text-gray-400 text-xs italic">
                        No active live connections at present.
                      </div>
                    ) : (
                      chatThreads.map((thread) => {
                        const isSelected = selectedThread && 
                          selectedThread.propertyId === thread.propertyId && 
                          selectedThread.sessionId === thread.sessionId;
                        return (
                          <button
                            key={`${thread.propertyId}:${thread.sessionId}`}
                            onClick={() => setSelectedThread(thread)}
                            className={`w-full text-left p-4 transition-all flex flex-col gap-1.5 outline-none hover:bg-gray-50/80 cursor-pointer ${
                              isSelected ? 'bg-amber-50/40 border-l-4 border-[#D4AF37]' : ''
                            }`}
                          >
                            <div className="flex justify-between items-start w-full">
                              <span className="font-sans font-bold text-xs text-[#0F2D52]">
                                {thread.customerName}
                              </span>
                              <span className="text-[8px] font-mono text-gray-400 font-bold uppercase tracking-wider">
                                {new Date(thread.lastTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wide truncate">
                              {thread.propertyName}
                            </span>
                            <p className="text-[11px] text-gray-500 font-medium truncate leading-normal">
                              {thread.lastMessage}
                            </p>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Right Side: Message Thread View */}
                <div className="md:col-span-2 flex flex-col h-full bg-white min-h-[500px]">
                  {selectedThread ? (
                    <div className="flex flex-col h-full justify-between flex-1">
                      {/* Thread Header */}
                      <div className="p-4 border-b border-[#0F2D52]/10 bg-slate-50 flex justify-between items-center shrink-0">
                        <div>
                          <span className="text-[9px] font-bold uppercase tracking-widest text-[#D4AF37]">
                            CONVERSATION THREAD
                          </span>
                          <h4 className="text-sm font-bold text-[#0F2D52] font-sans">
                            {selectedThread.customerName}
                          </h4>
                          <p className="text-[10px] text-gray-400 font-medium">
                            Enquiring about: <strong className="text-gray-600 font-bold">{selectedThread.propertyName}</strong>
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 bg-[#0F2D52]/10 text-[#0F2D52] rounded">
                            Assigned: {selectedThread.agentName}
                          </span>
                        </div>
                      </div>

                      {/* Messages Logs */}
                      <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[360px] bg-slate-50/20">
                        {selectedThread.messages?.map((msg: any) => {
                          const isAgent = msg.senderRole === 'agent';
                          return (
                            <div
                              key={msg.id}
                              className={`flex flex-col max-w-[85%] ${isAgent ? 'self-end items-end ml-auto' : 'self-start items-start'}`}
                            >
                              <span className="text-[9px] font-bold text-gray-400 mb-0.5 px-1 uppercase tracking-wider">
                                {isAgent ? `${selectedThread.agentName} (Broker)` : msg.senderName}
                              </span>
                              <div
                                className={`px-3 py-2 text-xs rounded-2xl shadow-sm leading-relaxed whitespace-pre-line ${
                                  isAgent
                                    ? 'bg-[#0F2D52] text-white rounded-tr-none'
                                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                                }`}
                              >
                                {msg.text}
                              </div>
                              <span className="text-[8px] text-gray-400 font-bold px-1 mt-0.5 font-mono">
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Reply Entry box */}
                      <form onSubmit={handleSendAgentReply} className="p-4 border-t border-gray-150 bg-white flex gap-2 items-center shrink-0">
                        <input
                          id="admin-reply-input"
                          type="text"
                          placeholder={`Reply as ${selectedThread.agentName}...`}
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          className="flex-1 bg-gray-50 text-xs py-2.5 px-4 rounded-xl border border-gray-250 focus:border-[#0F2D52] focus:ring-1 focus:ring-[#0F2D52] outline-none"
                        />
                        <button
                          id="admin-reply-send-btn"
                          type="submit"
                          className="px-4 py-2 bg-[#0F2D52] hover:bg-[#184578] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                        >
                          Send Reply
                        </button>
                      </form>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-gray-450 space-y-3">
                      <MessageSquare className="w-12 h-12 text-gray-300 stroke-1" />
                      <div>
                        <h4 className="font-sans font-bold text-sm text-gray-700 uppercase tracking-widest">
                          No Active Dialogue Selected
                        </h4>
                        <p className="text-xs text-gray-400 font-sans mt-1">
                          Click on a client session in the sidebar list to view the full dialogue history and send real-time broker replies.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
