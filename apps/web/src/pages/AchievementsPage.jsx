import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Calendar, Plus } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';

const AchievementsPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    icon: '🏆',
  });

  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .order('date', { ascending: false });

    if (!error && data) {
      setAchievements(data);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to add achievements',
      });
      return;
    }

    const { error } = await supabase.from('achievements').insert([formData]);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    } else {
      toast({
        title: 'Success',
        description: 'Achievement added successfully!',
      });
      setFormData({ title: '', description: '', date: '', icon: '🏆' });
      setIsOpen(false);
      fetchAchievements();
    }
  };

  return (
    <>
      <Helmet>
        <title>Achievements - FinTech Hub</title>
        <meta name="description" content="Celebrate our milestones and achievements in fintech and banking modernization." />
      </Helmet>

      <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">Our Achievements</h1>
              <p className="text-slate-600">Celebrating milestones in fintech innovation</p>
            </div>
            {user && (
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                    <Plus className="w-5 h-5 mr-2" />
                    Add Achievement
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white border-slate-200">
                  <DialogHeader>
                    <DialogTitle className="text-slate-900">Add New Achievement</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="title" className="text-slate-700">Title</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        className="mt-2 bg-white border-slate-300 text-slate-900"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description" className="text-slate-700">Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                        className="mt-2 bg-white border-slate-300 text-slate-900"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="date" className="text-slate-700">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                        className="mt-2 bg-white border-slate-300 text-slate-900"
                      />
                    </div>
                    <div>
                      <Label htmlFor="icon" className="text-slate-700">Icon (emoji)</Label>
                      <Input
                        id="icon"
                        value={formData.icon}
                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                        className="mt-2 bg-white border-slate-300 text-slate-900"
                        placeholder="🏆"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Add Achievement
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>

          {loading ? (
            <div className="text-center py-24">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-blue-600"></div>
            </div>
          ) : achievements.length > 0 ? (
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200"></div>
              
              <div className="space-y-12">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pl-24"
                  >
                    {/* Circle on the line */}
                    <div className="absolute left-0 w-16 h-16 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center text-3xl shadow-sm z-10">
                      {achievement.icon || '🏆'}
                    </div>
                    
                    <div className="bg-white p-8 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 mb-3 uppercase tracking-wide">
                        <Calendar className="w-4 h-4" />
                        {new Date(achievement.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-3">{achievement.title}</h3>
                      <p className="text-slate-600 leading-relaxed text-lg">{achievement.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-xl border border-slate-200 border-dashed">
              <Award className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">No achievements yet</p>
              {user && (
                <p className="text-slate-400 mt-2">Be the first to add an achievement!</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AchievementsPage;