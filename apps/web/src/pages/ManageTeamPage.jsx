import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, Link } from 'react-router-dom';
import { motion, Reorder } from 'framer-motion';
import { ArrowLeft, Loader2, Save, Trash2, Plus, UploadCloud, Users, AlertCircle, Calendar, Briefcase, GripVertical, Edit2 } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import FileUpload from '@/components/FileUpload';
import { useTeamMembers } from '@/hooks/useTeamMembers';
import TeamMemberEditModal from '@/components/TeamMemberEditModal';

const ManageTeamPage = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const { 
    teamMembers, 
    loading, 
    sortMode, 
    setSortMode, 
    updateMember, 
    deleteMember, 
    updateDisplayOrder,
    refreshTeam 
  } = useTeamMembers();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    photo_url: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  const PREDEFINED_ROLES = [
    "Co-Founder",
    "Chief Editor",
    "Editor",
    "Advisory Board Member"
  ];

  const MAX_PROFILES = 10;
  const BIO_CHAR_LIMIT = 350;

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
    }
  }, [isAdmin, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoUpload = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
      const filePath = `team/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('team-photos')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('team-photos')
        .getPublicUrl(filePath);

      setFormData(prev => ({ ...prev, photo_url: data.publicUrl }));
      toast({ title: "Photo uploaded" });
    } catch (error) {
      console.error('Error uploading photo:', error);
      toast({ variant: "destructive", title: "Upload Failed", description: error.message });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (teamMembers.length >= MAX_PROFILES) {
      toast({ variant: "destructive", title: "Limit Reached", description: `Maximum ${MAX_PROFILES} members allowed.` });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase
        .from('team_members')
        .insert([{ ...formData, display_order: teamMembers.length }]);

      if (error) throw error;

      toast({ title: "Success", description: "Team member added" });
      setFormData({ name: '', role: '', bio: '', photo_url: '' });
      refreshTeam();
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Remove this team member?')) {
      await deleteMember(id);
    }
  };

  const handleEdit = (member) => {
    setSelectedMember(member);
    setIsEditModalOpen(true);
  };

  const handleReorder = (newOrder) => {
    if (sortMode === 'custom') {
      updateDisplayOrder(newOrder);
    }
  };

  if (!isAdmin) return null;

  return (
    <>
      <Helmet>
        <title>Manage Team - FinTech Hub Admin</title>
      </Helmet>

      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <Link to="/admin-dashboard">
                <Button variant="ghost" className="mb-2 pl-0 hover:pl-2 transition-all">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-3xl font-bold text-slate-900">Manage Team Members</h1>
            </div>
            
            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
              <Users className="w-5 h-5 text-blue-600" />
              <div className="text-sm">
                <span className="font-medium text-slate-700">Active Profiles:</span>
                <span className={`ml-2 font-bold ${teamMembers.length >= MAX_PROFILES ? 'text-red-600' : 'text-slate-900'}`}>
                  {teamMembers.length} / {MAX_PROFILES}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Add New Form */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sticky top-24">
                <h2 className="text-xl font-bold text-slate-900 flex items-center mb-6">
                  <Plus className="w-5 h-5 mr-2 text-blue-600" />
                  Add Profile
                </h2>
                
                {teamMembers.length >= MAX_PROFILES ? (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <div className="flex items-start">
                      <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-2 flex-shrink-0" />
                      <p className="text-sm text-red-700">Limit reached. Remove a profile to add a new one.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Jane Doe"
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="role">Role</Label>
                      <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                        className="flex h-10 w-full rounded-md border border-slate-300 bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 mt-1"
                      >
                        <option value="" disabled>Select a role</option>
                        {PREDEFINED_ROLES.map(role => (
                          <option key={role} value={role}>{role}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="bio">Introduction</Label>
                      <Textarea
                        id="bio"
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        placeholder="Short intro..."
                        className="mt-1 resize-none"
                        rows={4}
                        maxLength={BIO_CHAR_LIMIT}
                        required
                      />
                      <div className="flex justify-end mt-1">
                        <span className="text-xs text-slate-400">
                          {formData.bio.length}/{BIO_CHAR_LIMIT}
                        </span>
                      </div>
                    </div>

                    <div>
                      <Label className="mb-2 block">Photo</Label>
                      {formData.photo_url ? (
                        <div className="relative group">
                           <img 
                             src={formData.photo_url} 
                             alt="Preview" 
                             className="w-full h-40 object-cover rounded-md border border-slate-200" 
                           />
                           <Button 
                             type="button" 
                             variant="destructive" 
                             size="sm"
                             className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                             onClick={() => setFormData({...formData, photo_url: ''})}
                           >
                             Remove
                           </Button>
                        </div>
                      ) : (
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors">
                          {uploading ? (
                            <Loader2 className="w-6 h-6 text-blue-500 animate-spin mx-auto" />
                          ) : (
                            <FileUpload 
                              onFileSelect={handlePhotoUpload}
                              accept={['image/jpeg', 'image/png', 'image/webp']}
                            >
                              <div className="flex flex-col items-center cursor-pointer">
                                <UploadCloud className="w-6 h-6 text-slate-400 mb-2" />
                                <span className="text-xs text-slate-500">Click to upload</span>
                              </div>
                            </FileUpload>
                          )}
                        </div>
                      )}
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-blue-600 hover:bg-blue-700" 
                      disabled={submitting || uploading}
                    >
                      {submitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                      Add Member
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Member List */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-wrap gap-2 justify-between items-center">
                  <div className="flex gap-2">
                    <Button 
                      variant={sortMode === 'date' ? "default" : "outline"} 
                      size="sm"
                      onClick={() => setSortMode('date')}
                      className="text-xs"
                    >
                      <Calendar className="w-3 h-3 mr-2" />
                      Date Added
                    </Button>
                    <Button 
                      variant={sortMode === 'role' ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSortMode('role')}
                      className="text-xs"
                    >
                      <Briefcase className="w-3 h-3 mr-2" />
                      By Role
                    </Button>
                    <Button 
                      variant={sortMode === 'custom' ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSortMode('custom')}
                      className="text-xs"
                    >
                      <GripVertical className="w-3 h-3 mr-2" />
                      Custom Order
                    </Button>
                  </div>
                  {sortMode === 'custom' && (
                    <span className="text-xs text-blue-600 font-medium animate-pulse">
                      Drag to reorder
                    </span>
                  )}
                </div>
                
                {loading ? (
                  <div className="p-12 flex justify-center">
                    <Loader2 className="w-8 h-8 text-slate-300 animate-spin" />
                  </div>
                ) : teamMembers.length === 0 ? (
                  <div className="p-12 text-center text-slate-500">No team members found.</div>
                ) : (
                  <div className="p-0">
                    {sortMode === 'custom' ? (
                      <Reorder.Group axis="y" values={teamMembers} onReorder={handleReorder} className="divide-y divide-slate-100">
                        {teamMembers.map((member) => (
                          <Reorder.Item key={member.id} value={member} className="bg-white">
                             <MemberListItem 
                               member={member} 
                               onEdit={() => handleEdit(member)}
                               onDelete={() => handleDelete(member.id)}
                               isDraggable={true}
                             />
                          </Reorder.Item>
                        ))}
                      </Reorder.Group>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {teamMembers.map((member) => (
                          <MemberListItem 
                             key={member.id}
                             member={member} 
                             onEdit={() => handleEdit(member)}
                             onDelete={() => handleDelete(member.id)}
                             isDraggable={false}
                           />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <TeamMemberEditModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)}
        member={selectedMember}
        onSave={updateMember}
      />
    </>
  );
};

const MemberListItem = ({ member, onEdit, onDelete, isDraggable }) => (
  <div className={`p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors group ${isDraggable ? 'cursor-grab active:cursor-grabbing' : ''}`}>
    {isDraggable && <GripVertical className="w-5 h-5 text-slate-300 flex-shrink-0" />}
    
    <div className="flex-shrink-0">
      {member.photo_url ? (
        <img 
          src={member.photo_url} 
          alt={member.name} 
          className="w-12 h-12 rounded-full object-cover border border-slate-200 pointer-events-none"
        />
      ) : (
        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
          <Users className="w-6 h-6" />
        </div>
      )}
    </div>
    
    <div className="flex-grow min-w-0">
      <div className="flex items-center gap-2 mb-0.5">
        <h3 className="font-semibold text-slate-900 truncate">{member.name}</h3>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100 truncate">
          {member.role}
        </span>
      </div>
      <p className="text-xs text-slate-500 line-clamp-1 truncate">{member.bio}</p>
    </div>
    
    <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600" onClick={onEdit}>
        <Edit2 className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-600" onClick={onDelete}>
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  </div>
);

export default ManageTeamPage;