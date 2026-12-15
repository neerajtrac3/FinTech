import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, AlertCircle, Send, ShieldCheck, PenTool, BookOpen, Users, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const SubmissionGuidelinesPage = () => {
  const sections = [
    {
      title: "Purpose of the Platform",
      icon: BookOpen,
      content: (
        <p>
          FinTech Hub is dedicated to democratizing access to financial technology knowledge. 
          We aim to bridge the gap between traditional banking and modern technological innovations 
          by providing a platform for experts to share actionable insights, research, and case studies.
        </p>
      )
    },
    {
      title: "Who Can Submit",
      icon: Users,
      content: (
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Industry Professionals:</strong> Bankers, Fintech founders, Product Managers, and C-level executives.</li>
          <li><strong>Developers & Engineers:</strong> Technical experts working on financial systems, blockchain, security, or AI.</li>
          <li><strong>Researchers & Academics:</strong> Scholars studying the impact of technology on finance.</li>
          <li><strong>Consultants:</strong> Strategy and transformation experts with proven track records.</li>
        </ul>
      )
    },
    {
      title: "Article Requirements",
      icon: PenTool,
      content: (
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Length:</strong> 800 to 1,500 words.</li>
          <li><strong>Originality:</strong> Content must be 100% original and not published elsewhere.</li>
          <li><strong>Tone:</strong> Professional, informative, and objective. Avoid overly casual language.</li>
          <li><strong>Formatting:</strong> Use clear headings (H2, H3), bullet points, and short paragraphs for readability.</li>
          <li><strong>Data:</strong> Back up claims with credible sources and data links.</li>
        </ul>
      )
    },
    {
      title: "Topics We Prioritize",
      icon: CheckCircle2,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div>
             <h4 className="font-semibold text-slate-800 mb-2">Banking Innovation</h4>
             <ul className="list-disc pl-5 text-sm space-y-1">
               <li>Core Banking Modernization</li>
               <li>Open Banking & APIs</li>
               <li>Digital Transformation Strategies</li>
             </ul>
           </div>
           <div>
             <h4 className="font-semibold text-slate-800 mb-2">Emerging Tech</h4>
             <ul className="list-disc pl-5 text-sm space-y-1">
               <li>AI & Machine Learning in Finance</li>
               <li>Blockchain & DeFi</li>
               <li>Cybersecurity & RegTech</li>
             </ul>
           </div>
        </div>
      )
    },
    {
      title: "What We Do Not Accept",
      icon: AlertTriangle,
      content: (
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Promotional Content:</strong> Articles written solely to sell a product or service.</li>
          <li><strong>Press Releases:</strong> We focus on insights, not news announcements.</li>
          <li><strong>Plagiarism:</strong> Any form of copied content will result in an immediate ban.</li>
          <li><strong>Investment Advice:</strong> We do not publish financial advice or token promotion.</li>
        </ul>
      )
    },
    {
      title: "Author Bio Requirements",
      icon: Users,
      content: (
        <p>
          Every article must be accompanied by a brief author bio (50-100 words), a professional headshot, 
          and links to your LinkedIn or personal website. This helps build credibility and allows readers to connect with you.
        </p>
      )
    },
    {
      title: "Submission Process",
      icon: Send,
      content: (
        <ol className="list-decimal pl-5 space-y-2">
          <li>Create an account on FinTech Hub.</li>
          <li>Navigate to the "Articles" section and click "Create Article".</li>
          <li>Draft your content using our editor or paste it from your preferred tool.</li>
          <li>Submit for review. Your status will change to "Pending".</li>
        </ol>
      )
    },
    {
      title: "Editorial Review Criteria",
      icon: ShieldCheck,
      content: (
        <p>
          Our editorial team reviews submissions based on <strong>Quality</strong> (clarity and grammar), 
          <strong>Relevance</strong> (fit for our audience), and <strong>Accuracy</strong> (factual correctness). 
          Reviews typically take 5-7 business days. You will be notified via email of the outcome.
        </p>
      )
    },
    {
      title: "Rights & Permissions",
      icon: AlertCircle,
      content: (
        <p>
          By submitting to FinTech Hub, you grant us the right to publish, edit, and distribute your content. 
          You retain moral rights, but we require exclusivity for the first 14 days after publication. 
          After that, you may republish with a canonical link back to the original article on FinTech Hub.
        </p>
      )
    }
  ];

  return (
    <>
      <Helmet>
        <title>Article Submission Guidelines - FinTech Hub</title>
        <meta name="description" content="Guidelines for contributing articles to FinTech Hub. Learn about our editorial process, requirements, and prioritized topics." />
      </Helmet>

      <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Article Submission Guidelines</h1>
            <p className="text-xl text-slate-600">Everything you need to know about contributing to FinTech Hub</p>
          </motion.div>

          <div className="space-y-8">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <section.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-grow">
                    <h2 className="text-xl font-bold text-slate-900 mb-4">{section.title}</h2>
                    <div className="text-slate-600 leading-relaxed">
                      {section.content}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 text-center bg-blue-600 rounded-2xl p-8 text-white shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-4">Ready to Contribute?</h2>
            <p className="mb-8 text-blue-100 max-w-2xl mx-auto">
              Share your expertise with thousands of fintech professionals. Join our community of thought leaders today.
            </p>
            <Link to="/articles/new">
              <Button size="lg" variant="secondary" className="font-bold">
                Start Writing Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default SubmissionGuidelinesPage;