import React from 'react';
import { motion } from 'framer-motion';
import { Download, ClipboardList, Brain, Database, Network, Shield, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const iconMap = {
  ClipboardList,
  Brain,
  Database,
  Network,
  Shield,
  FileText,
};

const ModernizationToolCard = ({ tool }) => {
  const { toast } = useToast();
  const IconComponent = iconMap[tool.icon] || FileText;

  const handleDownload = () => {
    if (tool.file_url) {
      // Open file URL in new tab for download
      window.open(tool.file_url, '_blank');
      toast({
        title: "Download Started",
        description: `${tool.title} is being downloaded.`,
      });
    } else {
      toast({
        title: "Download Unavailable",
        description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      });
    }
  };

  const categoryColors = {
    'Assessment Templates': 'bg-blue-50 text-blue-700 border-blue-200',
    'AI Readiness': 'bg-purple-50 text-purple-700 border-purple-200',
    'Data Quality': 'bg-green-50 text-green-700 border-green-200',
    'Architecture': 'bg-orange-50 text-orange-700 border-orange-200',
    'Governance': 'bg-red-50 text-red-700 border-red-200',
  };

  const categoryColor = categoryColors[tool.category] || 'bg-slate-50 text-slate-700 border-slate-200';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-200 flex flex-col h-full"
    >
      <div className="p-6 flex-1 flex flex-col">
        {/* Icon and Category Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
            <IconComponent className="w-7 h-7 text-white" />
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryColor}`}>
            {tool.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight">
          {tool.title}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
          {tool.description}
        </p>

        {/* Download Button */}
        <Button
          onClick={handleDownload}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md hover:shadow-lg transition-all duration-300"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Template
        </Button>
      </div>

      {/* Bottom Accent */}
      <div className="h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500" />
    </motion.div>
  );
};

export default ModernizationToolCard;