import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

export const useTeamMembers = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortMode, setSortMode] = useState('date'); // 'date', 'role', 'custom'
  const { toast } = useToast();

  const ROLE_ORDER = {
    "Co-Founder": 1,
    "Chief Editor": 2,
    "Editor": 3,
    "Advisory Board Member": 4
  };

  const fetchTeamMembers = useCallback(async () => {
    setLoading(true);
    try {
      let query = supabase.from('team_members').select('*');
      
      // Initial fetch order - we'll sort client side for complex logic to keep it snappy
      // but we fetch by display_order if custom mode is on, otherwise created_at
      if (sortMode === 'custom') {
        query = query.order('display_order', { ascending: true });
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      let sortedData = [...(data || [])];

      if (sortMode === 'role') {
        sortedData.sort((a, b) => {
          const roleA = ROLE_ORDER[a.role] || 99;
          const roleB = ROLE_ORDER[b.role] || 99;
          return roleA - roleB;
        });
      }
      
      setTeamMembers(sortedData);
    } catch (err) {
      console.error('Error fetching team members:', err);
      setError(err.message);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load team members"
      });
    } finally {
      setLoading(false);
    }
  }, [sortMode, toast]);

  useEffect(() => {
    fetchTeamMembers();
  }, [fetchTeamMembers]);

  const updateMember = async (id, updates) => {
    try {
      const { error: updateError } = await supabase
        .from('team_members')
        .update(updates)
        .eq('id', id);

      if (updateError) throw updateError;

      setTeamMembers(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
      toast({
        title: "Success",
        description: "Team member updated successfully"
      });
      return true;
    } catch (err) {
      console.error('Error updating member:', err);
      toast({
        variant: "destructive",
        title: "Error",
        description: err.message
      });
      return false;
    }
  };

  const deleteMember = async (id) => {
    try {
      const { error: deleteError } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      setTeamMembers(prev => prev.filter(m => m.id !== id));
      toast({
        title: "Deleted",
        description: "Team member removed successfully"
      });
      return true;
    } catch (err) {
      console.error('Error deleting member:', err);
      toast({
        variant: "destructive",
        title: "Error",
        description: err.message
      });
      return false;
    }
  };

  const updateDisplayOrder = async (newOrder) => {
    // Optimistic update
    setTeamMembers(newOrder);

    try {
      const updates = newOrder.map((member, index) => ({
        id: member.id,
        display_order: index
      }));

      // Update one by one or use upsert if supported for batch updates on ID
      // Supabase upsert requires all non-null columns if not partial, 
      // but here we just want to update display_order. 
      // Simple loop is safest for small datasets (team < 20).
      
      const promises = updates.map(u => 
        supabase.from('team_members').update({ display_order: u.display_order }).eq('id', u.id)
      );

      await Promise.all(promises);
      
    } catch (err) {
      console.error('Error updating order:', err);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to save new order"
      });
      fetchTeamMembers(); // Revert on error
    }
  };

  return {
    teamMembers,
    loading,
    error,
    updateMember,
    deleteMember,
    updateDisplayOrder,
    setSortMode,
    sortMode,
    refreshTeam: fetchTeamMembers
  };
};