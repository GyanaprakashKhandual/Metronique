'use client';

import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Video, Menu, X, Users, Share2, Lock, 
  Download, Upload, Mic, Zap, Cloud, Globe, ChevronRight,
  BarChart3, Palette, Workflow, Smartphone, Layers, Grid3x3, 
  FileText, Settings, Eye, Pen, Github, Send, Clock, 
  Briefcase, TrendingUp, Gauge, ArrowRight, CheckCircle,
  AlertCircle, Monitor, Play, Link2, Shield, Zap as Lightning, 
  BookOpen, Cog, Heart, Smile, Radio, Wifi, Search, Bell,
  Calendar, MessageSquare, Volume2, Maximize2, X as CloseIcon,
  ListTodo, Bug, FolderOpen, Users as PeopleIcon, LineChart, Code
} from 'lucide-react';

export default function Homepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('docs');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const products = [
    {
      id: 'docs',
      name: 'Docs',
      icon: FileText,
      description: 'Collaborative document editing with real-time updates, AI-powered writing assistance, and seamless team collaboration.',
      features: ['Real-time collaboration', 'AI Writing Assistant', 'Version control', 'Comments & suggestions', 'Rich formatting'],
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 'forms',
      name: 'Forms',
      icon: Grid3x3,
      description: 'Create powerful forms and surveys with AI-generated questions, conditional logic, and advanced analytics.',
      features: ['Form builder', 'AI question generator', 'Conditional logic', 'Response analytics', 'Survey templates'],
      color: 'from-purple-400 to-purple-600'
    },
    {
      id: 'issues',
      name: 'Issues',
      icon: Bug,
      description: 'Track and manage issues with intelligent tagging, priority management, and AI-powered issue resolution suggestions.',
      features: ['Issue tracking', 'Priority management', 'AI suggestions', 'Custom workflows', 'Integrations'],
      color: 'from-red-400 to-red-600'
    },
    {
      id: 'meet',
      name: 'Meet',
      icon: Video,
      description: 'Enterprise video conferencing with AI-powered meeting notes, automatic transcription, and intelligent recording.',
      features: ['HD video conferencing', 'AI meeting notes', 'Auto transcription', 'Screen sharing', 'Recording & analytics'],
      color: 'from-green-400 to-green-600'
    },
    {
      id: 'metronique',
      name: 'Metronique',
      icon: Briefcase,
      description: 'Unified workspace management with organizational hierarchy, team collaboration, and department integration.',
      features: ['Org hierarchy', 'Team management', 'Department integration', 'Access control', 'Analytics'],
      color: 'from-orange-400 to-orange-600'
    },
    {
      id: 'peoples',
      name: 'Peoples',
      icon: PeopleIcon,
      description: 'Employee management system with HR integration, org charts, and people analytics for better workforce insights.',
      features: ['Employee profiles', 'Org charts', 'HR integration', 'People analytics', 'Directory'],
      color: 'from-pink-400 to-pink-600'
    },
    {
      id: 'projects',
      name: 'Projects',
      icon: FolderOpen,
      description: 'Project management with intelligent task allocation, timeline tracking, and AI-powered insights.',
      features: ['Task management', 'Timeline tracking', 'Resource allocation', 'Progress tracking', 'Reports'],
      color: 'from-indigo-400 to-indigo-600'
    },
    {
      id: 'sheets',
      name: 'Sheets',
      icon: BarChart3,
      description: 'Powerful spreadsheet application with AI calculations, real-time collaboration, and advanced analytics.',
      features: ['Real-time collaboration', 'AI formulas', 'Data analysis', 'Charts & graphs', 'Automation'],
      color: 'from-cyan-400 to-cyan-600'
    },
    {
      id: 'slides',
      name: 'Slides',
      icon: Play,
      description: 'Create stunning presentations with AI-powered design suggestions, smart layouts, and presenter tools.',
      features: ['AI design', 'Smart layouts', 'Presenter tools', 'Animations', 'Real-time collaboration'],
      color: 'from-yellow-400 to-yellow-600'
    },
    {
      id: 'tests',
      name: 'Tests',
      icon: CheckCircle,
      description: 'Assessment platform with automated grading, question banks, and detailed performance analytics.',
      features: ['Question bank', 'Auto grading', 'Performance analytics', 'Test templates', 'Reporting'],
      color: 'from-teal-400 to-teal-600'
    },
    {
      id: 'todo',
      name: 'Todo',
      icon: ListTodo,
      description: 'Smart task management with AI prioritization, deadline tracking, and team coordination.',
      features: ['Task lists', 'AI prioritization', 'Deadline tracking', 'Reminders', 'Team sharing'],
      color: 'from-lime-400 to-lime-600'
    },
    {
      id: 'videos',
      name: 'Videos',
      icon: Video,
      description: 'Video management platform with AI tagging, smart search, and collaborative playback features.',
      features: ['Video hosting', 'AI tagging', 'Smart search', 'Playback analytics', 'Sharing controls'],
      color: 'from-violet-400 to-violet-600'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
      {/* SVG Background Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated SVG Shapes */}
      <motion.div 
        className="fixed top-20 right-10 pointer-events-none"
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <svg width="200" height="200" viewBox="0 0 200 200">
          <path
            d="M100,20 L180,100 L100,180 L20,100 Z"
            fill="none"
            stroke="black"
            strokeWidth="1"
            opacity="0.1"
          />
        </svg>
      </motion.div>

      {/* Navbar */}
      <motion.nav 
        className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-black/10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Briefcase className="w-6 h-6" />
              <span className="text-xl font-bold">Metronique</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="hover:text-gray-600 transition">Features</a>
              <button 
                onClick={() => setProductModalOpen(true)}
                className="hover:text-gray-600 transition"
              >
                Products
              </button>
              <a href="#integrations" className="hover:text-gray-600 transition">Integrations</a>
              <a href="#help" className="hover:text-gray-600 transition">Help</a>
              <button className="px-4 py-2 hover:bg-gray-100 rounded-lg transition">
                Sign In
              </button>
              <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                Subscribe
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            className="md:hidden bg-white border-t border-black/10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block hover:text-gray-600">Features</a>
              <button 
                onClick={() => {
                  setProductModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left hover:text-gray-600"
              >
                Products
              </button>
              <a href="#integrations" className="block hover:text-gray-600">Integrations</a>
              <a href="#help" className="block hover:text-gray-600">Help</a>
              <button className="w-full px-4 py-2 border border-black rounded-lg">Sign In</button>
              <button className="w-full px-4 py-2 bg-black text-white rounded-lg">Subscribe</button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Products Modal */}
      {productModalOpen && (
        <motion.div 
          className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setProductModalOpen(false)}
        >
          <motion.div 
            className="bg-white rounded-2xl max-w-6xl w-full max-h-96 flex overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Side - Products List */}
            <div className="w-64 bg-gray-50 border-r border-black/10 overflow-y-auto">
              <div className="p-6">
                <h3 className="text-lg font-bold mb-4">All Products</h3>
                <div className="space-y-2">
                  {products.map((product) => {
                    const Icon = product.icon;
                    return (
                      <button
                        key={product.id}
                        onClick={() => setSelectedProduct(product.id)}
                        className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center space-x-3 ${
                          selectedProduct === product.id
                            ? 'bg-black text-white'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <span className="font-medium">{product.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Side - Product Details */}
<div className="flex-1 p-8 overflow-y-auto">
  <div>
    {products.map((product) => {
      if (product.id !== selectedProduct) return null;
      const Icon = product.icon;
      return (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className={`bg-gradient-to-br ${product.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">{product.name}</h2>
                <p className="text-gray-600 mt-1">{product.description}</p>
              </div>
            </div>
            <button
              onClick={() => setProductModalOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-3">Key Features:</h3>
            <div className="grid grid-cols-2 gap-2">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <a href="#" className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
            View Project <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </motion.div>
      );
    })}
  </div>
</div>
          </motion.div>
        </motion.div>
      )}

      {/* Hero Section */}
      <motion.section 
        className="pt-32 pb-20 px-4"
        style={{ opacity, scale }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              Your Complete
              <br />
              <span className="bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
                Enterprise Workspace
              </span>
            </h1>
          </motion.div>

          <motion.p 
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            All-in-one platform integrated with OpenAI. Documents, meetings, projects, forms, analytics, and more. 
            Everything you need to manage your organization structure and operations in one unified workspace.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="px-8 py-4 bg-black text-white rounded-lg text-lg font-semibold hover:bg-gray-800 transition flex items-center justify-center">
              Start Free Trial <ChevronRight className="ml-2" />
            </button>
            <button className="px-8 py-4 border-2 border-black rounded-lg text-lg font-semibold hover:bg-gray-50 transition flex items-center justify-center">
              <Eye className="mr-2 w-5 h-5" /> Watch Demo
            </button>
          </motion.div>

          {/* Animated Hero Illustration */}
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <svg className="w-full max-w-4xl mx-auto" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
              {/* Main Container */}
              <motion.rect
                x="50" y="50" width="700" height="300" rx="10"
                fill="white" stroke="black" strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2 }}
              />
              
              {/* Products Grid */}
              <motion.rect x="70" y="70" width="220" height="80" rx="8" fill="#3B82F6" opacity="0.1" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 1 }} />
              <motion.rect x="310" y="70" width="220" height="80" rx="8" fill="#8B5CF6" opacity="0.1" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 1.2 }} />
              <motion.rect x="550" y="70" width="160" height="80" rx="8" fill="#EC4899" opacity="0.1" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 1.4 }} />
              
              <motion.rect x="70" y="170" width="220" height="80" rx="8" fill="#10B981" opacity="0.1" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 1.6 }} />
              <motion.rect x="310" y="170" width="220" height="80" rx="8" fill="#F59E0B" opacity="0.1" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 1.8 }} />
              <motion.rect x="550" y="170" width="160" height="80" rx="8" fill="#06B6D4" opacity="0.1" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 2 }} />
              
              {/* Center AI Badge */}
              <motion.circle cx="400" cy="210" r="25" fill="black" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.6, delay: 2.2 }} />
              <text x="400" y="218" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">AI</text>
            </svg>
          </motion.div>
        </div>
      </motion.section>

      {/* AI Powered Features */}
      <section id="features" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold text-center mb-4">Powered by OpenAI</h2>
            <p className="text-xl text-gray-600 text-center mb-16">Advanced AI capabilities across all products</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Lightning, title: "Smart Automation", desc: "AI-powered automation to streamline workflows and eliminate repetitive tasks" },
              { icon: Search, title: "Intelligent Search", desc: "Find anything instantly with AI-powered semantic search across all content" },
              { icon: BarChart3, title: "Advanced Analytics", desc: "Gain deep insights with AI-driven analytics and predictive recommendations" },
              { icon: Palette, title: "Smart Design", desc: "AI suggests optimal layouts, colors, and designs for your documents and presentations" },
              { icon: Mic, title: "Voice & Transcription", desc: "Real-time transcription and voice commands powered by advanced AI" },
              { icon: CheckCircle, title: "Quality Assurance", desc: "AI automatically checks content for errors, tone, and optimization" }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-8 rounded-xl border border-black/10 hover:border-black/30 transition"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <feature.icon className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Suite */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold text-center mb-4">Complete Product Suite</h2>
            <p className="text-xl text-gray-600 text-center mb-16">12 integrated products for complete workspace management</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 12).map((product, idx) => {
              const Icon = product.icon;
              return (
                <motion.div
                  key={idx}
                  className={`bg-gradient-to-br ${product.color} p-8 rounded-xl cursor-pointer transition group text-white`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => {
                    setSelectedProduct(product.id);
                    setProductModalOpen(true);
                  }}
                >
                  <Icon className="w-10 h-10 mb-4 opacity-80" />
                  <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                  <p className="text-sm opacity-90">{product.description.split(' ').slice(0, 8).join(' ')}...</p>
                  <div className="mt-4 flex items-center text-sm opacity-70 group-hover:opacity-100 transition">
                    View <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integration Features */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold text-center mb-4">Seamlessly Integrated</h2>
            <p className="text-xl text-gray-600 text-center mb-16">All products work together as one unified platform</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Unified Organization",
                desc: "One organizational structure across all products. Manage teams, departments, and permissions from a single dashboard with complete control over access levels",
                features: ["Org hierarchy", "Team management", "Permission control", "Role-based access"]
              },
              {
                title: "Real-time Collaboration",
                desc: "Work together in real-time across documents, projects, and meetings. See changes instantly and collaborate with AI-powered suggestions",
                features: ["Live editing", "AI suggestions", "Comments & mentions", "Activity tracking"]
              },
              {
                title: "Data Sync Across Products",
                desc: "Information automatically syncs across all products. Update a project and it reflects in meetings, analytics, and reports",
                features: ["Automatic sync", "Version control", "Data consistency", "Backup & recovery"]
              },
              {
                title: "Advanced Analytics",
                desc: "Get unified insights across all products. Understand team productivity, project progress, and organizational metrics in one place",
                features: ["Custom dashboards", "Real-time metrics", "Predictive analytics", "Export reports"]
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-8 rounded-xl border border-black/10"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                <div className="space-y-2">
                  {item.features.map((feat, i) => (
                    <div key={i} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section id="integrations" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold text-center mb-4">Enterprise Grade</h2>
            <p className="text-xl text-gray-600 text-center mb-16">Security, compliance, and support for large organizations</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "End-to-End Encryption", desc: "Military-grade encryption for all data at rest and in transit" },
              { icon: Lock, title: "Advanced Security", desc: "Two-factor authentication, SSO, IP whitelisting, and audit logs" },
              { icon: Cloud, title: "99.99% Uptime", desc: "Enterprise SLA with redundant infrastructure and automatic failover" },
              { icon: Globe, title: "Global Infrastructure", desc: "Data centers in multiple regions with automatic local routing" },
              { icon: Users, title: "Dedicated Support", desc: "24/7 priority support with dedicated account managers" },
              { icon: FileText, title: "Compliance Ready", desc: "GDPR, HIPAA, SOC 2 compliant with detailed compliance reports" }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-8 rounded-xl border border-black/10 hover:border-black/30 transition"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <feature.icon className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


 {/* Footer */}
      <footer className="bg-black text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Docs</a></li>
                <li><a href="#" className="hover:text-white transition">Forms</a></li>
                <li><a href="#" className="hover:text-white transition">Projects</a></li>
                <li><a href="#" className="hover:text-white transition">Meet</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">API Docs</a></li>
                <li><a href="#" className="hover:text-white transition">Tutorials</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition">Status</a></li>
                <li><a href="#" className="hover:text-white transition">Feedback</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Forums</a></li>
                <li><a href="#" className="hover:text-white transition">Slack</a></li>
                <li><a href="#" className="hover:text-white transition">Events</a></li>
                <li><a href="#" className="hover:text-white transition">Partners</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Press</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            {[
              { icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z", name: "Instagram" },
              { icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z", name: "Facebook" },
              { icon: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417a9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z", name: "Twitter" },
              { icon: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", name: "YouTube" },
              { icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", name: "LinkedIn" },
              { icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12", name: "GitHub" }
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href="#"
                className="hover:opacity-70 transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d={social.icon} />
                </svg>
              </motion.a>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Briefcase className="w-5 h-5" />
              <span>© 2024 Metronique. All rights reserved.</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
              <a href="#" className="hover:text-white transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}