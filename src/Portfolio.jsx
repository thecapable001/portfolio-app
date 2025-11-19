import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code2, Database, Cloud, Terminal, Cpu, FileCode, Award, GraduationCap, ChevronDown, Menu, X, MessageCircle, Send, Minimize2 } from 'lucide-react';

const Portfolio = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi! I am Samarth\'s AI assistant. Ask me about his skills, projects, or experience!' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [particles, setParticles] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      if (Math.random() > 0.95) {
        const newParticle = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          life: 1
        };
        setParticles(prev => [...prev.slice(-20), newParticle]);
      }
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    const particleInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          life: p.life - 0.02
        })).filter(p => p.life > 0)
      );
    }, 16);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(particleInterval);
    };
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage.trim().toLowerCase();
    setMessages(prev => [...prev, { type: 'user', text: inputMessage }]);
    setInputMessage('');

    setTimeout(() => {
      let botResponse = '';

      if (userMsg.includes('skill') || userMsg.includes('technology') || userMsg.includes('tech stack')) {
        botResponse = 'Samarth is proficient in Java, Python, JavaScript, C/C++, HTML, CSS, SQL. He works with React.js, Node.js, Express.js, MongoDB, MySQL, and cloud platforms like AWS and Oracle Cloud!';
      } else if (userMsg.includes('project')) {
        botResponse = 'Samarth has built ByteBridge (E-Learning Platform), BrainBuddy (Mental Health App), AWS Static Website Deployment, and a Spam Mail Detector using ML. Would you like details on any specific project?';
      } else if (userMsg.includes('education') || userMsg.includes('degree')) {
        botResponse = 'Samarth is currently pursuing MCA from AKTU and holds a B.Sc. in Mathematics from CSJMU Kanpur with a CGPA of 8.22!';
      } else if (userMsg.includes('certification') || userMsg.includes('certificate')) {
        botResponse = 'Samarth has certifications in AWS Cloud Practitioner, Oracle Cloud Infrastructure (Foundations & AI), NPTEL Java, DBMS, Python from HackerRank, and more!';
      } else if (userMsg.includes('contact') || userMsg.includes('email') || userMsg.includes('phone')) {
        botResponse = 'You can reach Samrth at reachsamarth2@gmail.com or call him at +91 9555926460. He is always open to new opportunities!';
      } else if (userMsg.includes('experience') || userMsg.includes('work')) {
        botResponse = 'Samarth specializes in full-stack development with hands-on experience in building e-learning platforms, mental health applications, and cloud deployments. He is passionate about DevOps and automation!';
      } else if (userMsg.includes('cloud') || userMsg.includes('aws') || userMsg.includes('oracle')) {
        botResponse = 'Samarth has expertise in AWS S3, Oracle Cloud Infrastructure, and has multiple cloud certifications including AWS Cloud Practitioner and Oracle Cloud Foundations Associate!';
      } else if (userMsg.includes('hello') || userMsg.includes('hi') || userMsg.includes('hey')) {
        botResponse = 'Hello! How can I help you learn more about Samarth\'s skills and experience today?';
      } else {
        botResponse = 'Great question! You can ask me about Samarth\'s skills, projects, education, certifications, or how to contact him. What would you like to know?';
      }

      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
    }, 500);
  };

  const skills = {
    languages: ['Java', 'Python', 'JavaScript', 'C/C++', 'HTML', 'CSS', 'SQL'],
    frameworks: ['React.js', 'Node.js', 'Express.js', 'scikit-learn'],
    databases: ['MongoDB', 'MySQL', 'MongoDB Atlas'],
    cloud: ['AWS S3', 'Oracle Cloud', 'GitHub Pages', 'Netlify'],
    tools: ['Git', 'GitHub', 'REST APIs', 'Linux']
  };

  const projects = [
    {
      title: 'ByteBridge',
      subtitle: 'Full-Stack E-Learning Platform',
      description: 'Responsive web-based e-learning platform bridging the gap between academic excellence and placement. Built with React.js, Node.js, Express.js, and MongoDB with integrated RESTful APIs.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs']
    },
    {
      title: 'BrainBuddy',
      subtitle: 'Mental Health Support Application',
      description: 'Full-stack mental health web application featuring secure authentication, real-time chat, session management, and guided therapy modules connecting users with certified therapists.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB Atlas']
    },
    {
      title: 'AWS Static Website Deployment',
      subtitle: 'Automated Cloud Deployment',
      description: 'Deployed static website on AWS S3 with automated update scripts, gaining hands-on experience in cloud hosting and cost-efficient deployment.',
      tech: ['AWS S3', 'Cloud Hosting', 'Automation']
    },
    {
      title: 'Spam Mail Detector',
      subtitle: 'Machine Learning Project',
      description: 'Applied machine learning algorithms for accurate detection and filtering of spam emails across multiple categories using Python and scikit-learn.',
      tech: ['Python', 'scikit-learn', 'Machine Learning']
    }
  ];

  const certifications = [
    { name: 'AWS Cloud Practitioner Essentials', org: 'AWS', date: 'Nov 2025' },
    { name: 'Cloud Infrastructure 2025 Certified Foundations Associate', org: 'Oracle', date: 'Oct 2025' },
    { name: 'Oracle Cloud Infrastructure Data Science Professional', org: 'Oracle', date: 'Sep 2025' },
    { name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', org: 'Oracle', date: 'Oct 2025' },
    { name: 'NPTEL Java Programming', org: 'NPTEL', date: 'May 2025' },
    { name: 'DBMS Part 1 & 2', org: 'Infosys Springboard', date: 'Jun 2025' },
    { name: 'Python', org: 'HackerRank', date: 'Aug 2025' }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
      period: 'Sep 2024 - Present'
    },
    {
      degree: 'Bachelor of Science in Mathematics',
      institution: 'Chhatrapati Shahu Ji Maharaj University, Kanpur',
      period: 'Jul 2019 - Aug 2024',
      details: 'CGPA: 8.22, Final Semester SGPA: 9.00'
    }
  ];

  const navItems = ['About', 'Skills', 'Projects', 'Education', 'Certifications', 'Contact'];

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen relative overflow-x-hidden">
      <div
        className="fixed pointer-events-none z-50 mix-blend-difference"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className={`w-8 h-8 border-2 border-cyan-400 rounded-full transition-all duration-200 ${isHovering ? 'scale-150' : 'scale-100'}`} />
        <div className="w-2 h-2 bg-cyan-400 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed pointer-events-none z-40"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: `rgba(6, 182, 212, ${particle.life})`,
            boxShadow: `0 0 10px rgba(6, 182, 212, ${particle.life})`,
            transition: 'all 0.016s linear'
          }}
        />
      ))}

      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          transform: `translateY(${scrollY * 0.5}px)`
        }} />
        <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <nav className="fixed top-0 left-0 right-0 z-40 bg-gray-950/80 backdrop-blur-lg border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-mono">
              {'</>'}
            </div>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item, idx) => (
                <a
                  key={idx}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  {item}
                </a>
              ))}
              <button
                onClick={() => setChatbotOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/20 transition-all text-cyan-400"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <MessageCircle className="w-4 h-4" />
                Ask AI
              </button>
            </div>

            <button
              className="md:hidden text-cyan-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              {navItems.map((item, idx) => (
                <a
                  key={idx}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-400 hover:text-cyan-400 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button
                onClick={() => {
                  setChatbotOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/20 transition-all text-cyan-400"
              >
                <MessageCircle className="w-4 h-4" />
                Ask AI
              </button>
            </div>
          )}
        </div>
      </nav>

      {chatbotOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-gray-900/95 backdrop-blur-xl border border-cyan-500/30 rounded-2xl shadow-2xl z-50 flex flex-col max-w-[calc(100vw-3rem)]">
          <div className="flex items-center justify-between p-4 border-b border-cyan-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold">AI Assistant</h3>
                <p className="text-xs text-gray-400">Ask me anything!</p>
              </div>
            </div>
            <button
              onClick={() => setChatbotOpen(false)}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <Minimize2 className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.type === 'user'
                      ? 'bg-cyan-500 text-white'
                      : 'bg-gray-800 text-gray-100'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleChatSubmit} className="p-4 border-t border-cyan-500/20">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about skills, projects..."
                className="flex-1 px-4 py-2 bg-gray-800 border border-cyan-500/20 rounded-lg focus:outline-none focus:border-cyan-500/50 text-white placeholder-gray-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 rounded-lg transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      )}

      {!chatbotOpen && (
        <button
          onClick={() => setChatbotOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full shadow-lg hover:scale-110 transition-transform z-40 flex items-center justify-center"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
      )}

      <section id="home" className="min-h-screen flex items-center justify-center relative px-6 pt-20">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-8">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full mb-6 backdrop-blur">
                <span className="text-cyan-400 font-mono text-sm">🚀 Open to Collaborations & Innovations</span>
              </div>
            </div>
            
            <div className="relative inline-block mb-6">
              <h1 className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent relative z-10 animate-pulse">
                SAMARTH SAXENA
              </h1>
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-cyan-400/10 via-blue-500/10 to-purple-600/10 blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            
            <div className="text-2xl md:text-3xl text-gray-400 mb-8 font-light">
              <span className="text-cyan-400 font-mono">{'<'}</span>
              Full Stack Developer & Cloud Enthusiast
              <span className="text-cyan-400 font-mono">{'/>'}</span>
            </div>
            
            <p className="text-xl text-gray-500 max-w-3xl mb-12 leading-relaxed">
              Passionate MCA graduate with expertise in full-stack development, cloud computing, and DevOps. 
              Driven by innovation and a commitment to building scalable applications with cutting-edge technologies.
            </p>
            
            <div className="flex gap-6 flex-wrap">
              <a
                href="mailto:reachsamarth2@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-gray-950 rounded-lg transition-all hover:scale-105"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <Mail className="w-5 h-5" />
                Get In Touch
              </a>
              <a
                href="tel:9555926460"
                className="flex items-center gap-2 px-6 py-3 border border-cyan-500/30 hover:bg-cyan-500/10 rounded-lg transition-all"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <Phone className="w-5 h-5" />
                +91 9555926460
              </a>
            </div>

            <div className="flex gap-6 mt-8">
              <a
                href="https://linkedin.com/in/samrth-saxena"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/thecapable001"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <Github className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-2xl">
                <img
                  src="samphoto1.png"
                  alt="Samrth Saxena"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-cyan-400" />
        </div>
      </section>

      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">About Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-gray-400 text-lg leading-relaxed">
                I am a dedicated technology enthusiast with a strong foundation in computer science and mathematics. 
                Currently pursuing my MCA, I combine academic excellence with practical experience in building 
                real-world applications.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                My journey in tech is driven by curiosity and a passion for solving complex problems. I specialize 
                in full-stack development, cloud infrastructure, and creating seamless user experiences. Known for 
                being a proactive team player with natural leadership qualities and adaptability in collaborative environments.
              </p>
            </div>
            
            <div className="bg-gray-900/50 backdrop-blur border border-cyan-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-cyan-400">Interests & Focus Areas</h3>
              <div className="flex flex-wrap gap-3">
                {['Web Development', 'Full Stack Development', 'Cloud Computing', 'DevOps', 'Data Structures & Algorithms', 
                  'REST APIs', 'Database Management', 'UI/UX Design', 'Open Source', 'Machine Learning'].map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-sm text-cyan-400"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-32 px-6 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Technical Arsenal</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-900/50 backdrop-blur border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <FileCode className="w-8 h-8 text-cyan-400" />
                <h3 className="text-2xl font-bold">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((lang, idx) => (
                  <span key={idx} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-lg text-sm">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 backdrop-blur border border-blue-500/20 rounded-2xl p-8 hover:border-blue-500/50 transition-all hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Code2 className="w-8 h-8 text-blue-400" />
                <h3 className="text-2xl font-bold">Frameworks</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((fw, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-lg text-sm">
                    {fw}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 backdrop-blur border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Database className="w-8 h-8 text-purple-400" />
                <h3 className="text-2xl font-bold">Databases</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.databases.map((db, idx) => (
                  <span key={idx} className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-lg text-sm">
                    {db}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 backdrop-blur border border-green-500/20 rounded-2xl p-8 hover:border-green-500/50 transition-all hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Cloud className="w-8 h-8 text-green-400" />
                <h3 className="text-2xl font-bold">Cloud & Hosting</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.cloud.map((cloud, idx) => (
                  <span key={idx} className="px-3 py-1 bg-green-500/10 text-green-400 rounded-lg text-sm">
                    {cloud}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 backdrop-blur border border-orange-500/20 rounded-2xl p-8 hover:border-orange-500/50 transition-all hover:scale-105 lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="w-8 h-8 text-orange-400" />
                <h3 className="text-2xl font-bold">Tools & Technologies</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((tool, idx) => (
                  <span key={idx} className="px-3 py-1 bg-orange-500/10 text-orange-400 rounded-lg text-sm">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Featured Projects</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-gray-900/50 backdrop-blur border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all hover:scale-105 group"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400 group-hover:bg-cyan-500/20 transition-all">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-600 group-hover:text-cyan-400 transition-colors" />
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-cyan-400 text-sm mb-4">{project.subtitle}</p>
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIdx) => (
                    <span key={techIdx} className="px-3 py-1 bg-gray-800 text-gray-400 rounded-lg text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-32 px-6 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Education</span>
          </h2>
          
          <div className="space-y-8">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="bg-gray-900/50 backdrop-blur border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-cyan-500/10 rounded-lg text-cyan-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
                    <p className="text-cyan-400 mb-2">{edu.institution}</p>
                    <p className="text-gray-500 mb-2">{edu.period}</p>
                    {edu.details && <p className="text-gray-400">{edu.details}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Certifications</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="bg-gray-900/50 backdrop-blur border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all hover:scale-105"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <Award className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="font-bold mb-2 text-lg">{cert.name}</h3>
                <p className="text-cyan-400 text-sm mb-1">{cert.org}</p>
                <p className="text-gray-500 text-sm">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 px-6 bg-gray-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Let's Build Something Amazing</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-12">
            I am always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="mailto:reachsamarth2@gmail.com"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-gray-950 rounded-lg transition-all hover:scale-105 font-semibold"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Mail className="w-5 h-5" />
              reachsamarth2@gmail.com
            </a>
            <a
              href="tel:9555926460"
              className="flex items-center justify-center gap-2 px-8 py-4 border border-cyan-500/30 hover:bg-cyan-500/10 rounded-lg transition-all font-semibold"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Phone className="w-5 h-5" />
              +91 9555926460
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p className="font-mono">© 2025 Samarth Saxena. Crafted with React & Passion.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;