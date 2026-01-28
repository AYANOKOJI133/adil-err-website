'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Home() {
  // Chapter state
  const [currentChapter, setCurrentChapter] = useState(1)
  const [isJourneyStarted, setIsJourneyStarted] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [skillInteracted, setSkillInteracted] = useState(false)
  const [currentProject, setCurrentProject] = useState(1)
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const [contactUnlocked, setContactUnlocked] = useState(false)
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [particles, setParticles] = useState<Particle[]>([])
  
  // Holographic card state
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null)
  const [rotationX, setRotationX] = useState(0)
  const [rotationY, setRotationY] = useState(0)
  
  const totalChapters = 6
  const totalProjects = 2

  // Adil's Skills - customized for his profile
  const skills: Skill[] = [
    { 
      name: 'C Programming', 
      description: 'Advanced C programming with deep expertise in memory management, multithreading, and system programming. Currently focused on performance optimization and secure coding practices.',
      experience: 'Advanced', 
      category: 'systems',
      icon: '⚙️'
    },
    { 
      name: 'Python', 
      description: 'Actively learning Python programming, exploring its applications in data processing, automation, and various problem-solving scenarios.',
      experience: 'Learning', 
      category: 'languages',
      icon: '🐍'
    },
    { 
      name: 'Web Development', 
      description: 'Building interactive web applications using HTML, CSS, and JavaScript. Created a complete web application with modern design and responsive layouts.',
      experience: 'Proficient', 
      category: 'web',
      icon: '🌐'
    },
    { 
      name: 'LaTeX', 
      description: 'Learning LaTeX for professional document preparation. Currently working towards certification to enhance technical documentation capabilities.',
      experience: 'Learning', 
      category: 'tools',
      icon: '📝'
    },
    { 
      name: 'Arduino', 
      description: 'Advanced Arduino programming and electronics. Experience with microcontroller projects, sensors, and automation systems. Creating interactive hardware prototypes.',
      experience: 'Advanced', 
      category: 'hardware',
      icon: '⚡'
    },
    { 
      name: '3D Modeling', 
      description: 'Creating 3D models and animations using Blender. Passionate about bringing creative ideas to life through digital sculpting and modeling.',
      experience: 'Intermediate', 
      category: 'creative',
      icon: '🎨'
    },
    { 
      name: 'Game Development', 
      description: 'Developed 16 small games in C, demonstrating programming prowess through interactive and entertaining applications.',
      experience: 'Advanced', 
      category: 'creative',
      icon: '🎮'
    },
    { 
      name: 'Data Structures', 
      description: 'Strong foundation in advanced data structures and algorithms, enabling efficient problem-solving and optimized code solutions.',
      experience: 'Advanced', 
      category: 'fundamentals',
      icon: '🔷'
    },
    { 
      name: 'System Programming', 
      description: 'Understanding low-level programming concepts including file handling, memory management, and system-level operations in C.',
      experience: 'Advanced', 
      category: 'systems',
      icon: '💻'
    },
    { 
      name: 'Error Handling', 
      description: 'Expertise in implementing robust error handling and debugging techniques to create reliable and stable software.',
      experience: 'Advanced', 
      category: 'practices',
      icon: '🛡️'
    },
    { 
      name: 'Multithreading', 
      description: 'Experience with concurrent programming and multithreading concepts in C, enabling efficient parallel task execution.',
      experience: 'Advanced', 
      category: 'systems',
      icon: '🔀'
    }
  ]

  // Adil's Projects
  const projects: Project[] = [
    {
      title: '16 Games in C',
      problem: 'Wanted to master C programming through practical application while creating entertaining and interactive experiences. Needed projects that would challenge my understanding of memory management, data structures, and system programming.',
      solution: 'Developed 16 small but complete games using pure C programming. Each game implements different concepts including arrays, pointers, file handling, and user input. Games range from simple puzzles to more complex interactive experiences.',
      outcome: 'Built a strong foundation in C programming through hands-on practice. Each game improved my understanding of memory management, data structures, and algorithm design. These projects demonstrate practical application of theoretical knowledge.',
      nextSteps: 'Plan to add multiplayer functionality, implement AI opponents, optimize performance, and explore game development libraries for more complex projects.'
    },
    {
      title: 'Interactive Web Application',
      problem: 'Needed to create a web presence that combines modern design with functional interactivity. Wanted to showcase programming skills across multiple technologies.',
      solution: 'Built a comprehensive web application using HTML, CSS, and vanilla JavaScript. Implemented responsive design, smooth animations, and interactive features without relying on frameworks. Focused on clean code, accessibility, and user experience.',
      outcome: 'Created a fully functional web application with intuitive navigation and engaging user interface. Demonstrated ability to work across the full web development stack without relying on external dependencies.',
      nextSteps: 'Looking to enhance with backend functionality, integrate databases, explore React or Vue.js frameworks, and add real-time features.'
    }
  ]

  // Initialize particles
  useEffect(() => {
    const newParticles: Particle[] = []
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1
      })
    }
    setParticles(newParticles)
  }, [])

  // Mouse tracking for particles and 3D rotation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      
      // Calculate rotation for 3D tilt effect based on screen center
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      const deltaX = (e.clientX - centerX) / centerX
      const deltaY = (e.clientY - centerY) / centerY
      
      setRotationX(deltaY)
      setRotationY(deltaX)
    }
    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Chapter navigation
  const goToChapter = useCallback((chapter: number) => {
    if (chapter < 1 || chapter > totalChapters || isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentChapter(chapter)
      setIsTransitioning(false)
      if (chapter === 3) {
        setSkillInteracted(false)
        setSelectedSkill(null)
      }
    }, 300)
  }, [isTransitioning, totalChapters])

  const nextChapter = useCallback(() => {
    goToChapter(currentChapter + 1)
  }, [currentChapter, goToChapter])

  const prevChapter = useCallback(() => {
    goToChapter(currentChapter - 1)
  }, [currentChapter, goToChapter])

  // Handle skill card click
  const handleSkillClick = useCallback((skill: Skill) => {
    setSelectedSkill(skill)
    setSkillInteracted(true)
  }, [])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isJourneyStarted) return
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault()
          nextChapter()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          prevChapter()
          break
        case 'Home':
          e.preventDefault()
          goToChapter(1)
          break
        case 'End':
          e.preventDefault()
          goToChapter(totalChapters)
          break
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isJourneyStarted, nextChapter, prevChapter, goToChapter, totalChapters])


  // Contact terminal animation
  const unlockContact = () => {
    setContactUnlocked(true)
    const lines: TerminalLine[] = [
      { text: '> Decrypting contact information...', type: 'normal' },
      { text: '> Verifying access permissions...', type: 'normal' },
      { text: '> Access granted.', type: 'success' },
      { text: '> Contact channels unlocked.', type: 'success' }
    ]
    
    lines.forEach((line, index) => {
      setTimeout(() => {
        setTerminalLines(prev => [...prev, line])
      }, index * 600)
    })
  }

  // Progress calculation
  const progress = ((currentChapter - 1) / (totalChapters - 1)) * 100

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f5f5f5] overflow-hidden selection:bg-rose-500 selection:text-white">
      {/* Animated Particle Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((particle, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-rose-500/30"
            style={{
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              x: [0, particle.vx * 100],
              y: [0, particle.vy * 100],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear"
            }}
            initial={{
              x: particle.x,
              y: particle.y
            }}
          />
        ))}
      </div>

      {/* Mouse glow effect */}
      <motion.div
        className="fixed w-96 h-96 rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(225, 29, 72, 0.25) 0%, transparent 70%)',
        }}
        animate={{
          x: mousePosition.x - 192,
          y: mousePosition.y - 192
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />

      {/* Progress Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: isJourneyStarted ? 0 : -100, opacity: isJourneyStarted ? 1 : 0 }}
        className="fixed top-0 left-0 right-0 p-6 z-50 flex flex-col items-center gap-4 bg-gradient-to-b from-[#0a0a0b] to-transparent"
      >
        <div className="w-full max-w-[300px] h-1 bg-[#1a1a1e] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-rose-500 to-pink-600 shadow-[0_0_30px_rgba(225,29,72,0.8)]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="flex gap-3">
          {Array.from({ length: totalChapters }, (_, i) => (
            <motion.button
              key={i}
              onClick={() => isJourneyStarted && goToChapter(i + 1)}
              className={`relative w-2 h-2 rounded-full transition-all ${
                currentChapter === i + 1 ? 'bg-rose-500' : 'bg-[#27272a]'
              }`}
              animate={{
                scale: currentChapter === i + 1 ? 1.5 : 1,
              }}
              whileHover={{ scale: 1.2 }}
              aria-label={`Go to chapter ${i + 1}`}
            >
              {currentChapter === i + 1 && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-rose-500"
                  animate={{
                    scale: [1, 2],
                    opacity: [1, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="relative w-full min-h-screen flex items-center justify-center p-8 z-10">
        {/* Chapter 1: Entry */}
        <AnimatePresence mode="wait">
          {currentChapter === 1 && (
            <motion.section
              key="chapter1"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-5xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
                className="mb-8"
              >
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 p-1 shadow-[0_0_40px_rgba(225,29,72,0.4)]">
                  <div className="w-full h-full rounded-full bg-[#0a0a0b] flex items-center justify-center text-5xl">
                    👨‍💻
                  </div>
                </div>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-rose-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                {isJourneyStarted ? 'Hello, I\'m' : 'Hello, I\'m'}
              </h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-5xl md:text-7xl font-bold mb-8"
              >
                <span className="text-rose-500">ADIL</span> ERRABHY
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-xl md:text-2xl text-[#a1a1aa] mb-12 leading-relaxed"
              >
                Engineering Student • Programmer • C & Python Enthusiast
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="flex justify-center gap-4 mb-12"
              >
                <div className="px-4 py-2 bg-[#1a1a1e] rounded-full border border-rose-500/30 text-rose-400 flex items-center gap-2">
                  <span>📍</span>
                  <span>Morocco</span>
                </div>
                <div className="px-4 py-2 bg-[#1a1a1e] rounded-full border border-rose-500/30 text-rose-400 flex items-center gap-2">
                  <span>🎓</span>
                  <span>ENSA Agadir</span>
                </div>
                <div className="px-4 py-2 bg-[#1a1a1e] rounded-full border border-rose-500/30 text-rose-400 flex items-center gap-2">
                  <span>🎂</span>
                  <span>19 years old</span>
                </div>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(225, 29, 72, 0.7)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsJourneyStarted(true)
                  nextChapter()
                }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-full text-xl transition-all hover:shadow-[0_0_40px_rgba(225,29,72,0.5)] cursor-pointer"
              >
                <span>Begin Journey</span>
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 blur-xl opacity-80" />
              </motion.button>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Chapter 2: Identity */}
        <AnimatePresence mode="wait">
          {currentChapter === 2 && (
            <motion.section
              key="chapter2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6 }}
              className="max-w-5xl w-full"
            >
              <header className="text-center mb-16">
                <motion.span
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-block text-sm font-semibold text-rose-500 tracking-[0.3em] uppercase mb-6"
                >
                  02
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent"
                >
                  About Me
                </motion.h2>
              </header>
              
              {/* Personal Info Cards */}
              <div className="grid md:grid-cols-2 gap-6 mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-8 rounded-2xl border border-rose-500/20 hover:border-rose-500/50 transition-all group"
                >
                  <div className="text-3xl mb-4">👨‍🎓</div>
                  <h3 className="text-2xl font-bold mb-3 text-rose-400">Education</h3>
                  <p className="text-[#a1a1aa] leading-relaxed">
                    Currently pursuing Engineering at <span className="text-white font-semibold">ENSA Agadir</span>, 
                    first-year preparatory classes (CP2). Passionate about diving deeper into programming 
                    and system engineering.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-8 rounded-2xl border border-rose-500/20 hover:border-rose-500/50 transition-all"
                >
                  <div className="text-3xl mb-4">💡</div>
                  <h3 className="text-2xl font-bold mb-3 text-rose-400">My Passion</h3>
                  <p className="text-[#a1a1aa] leading-relaxed">
                    Deeply passionate about programming, with special focus on <span className="text-white font-semibold">C</span> 
                    and <span className="text-white font-semibold">Python</span>. Currently exploring advanced concepts 
                    in memory management, multithreading, and system programming.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-8 rounded-2xl border border-rose-500/20 hover:border-rose-500/50 transition-all"
                >
                  <div className="text-3xl mb-4">🌍</div>
                  <h3 className="text-2xl font-bold mb-3 text-rose-400">Languages</h3>
                  <p className="text-[#a1a1aa] leading-relaxed">
                    Fluent in <span className="text-white font-semibold">English</span>, <span className="text-white font-semibold">French</span>, 
                    and <span className="text-white font-semibold">Arabic</span>. This multilingual capability helps me 
                    connect with diverse communities and access global resources.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 }}
                  className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-8 rounded-2xl border border-rose-500/20 hover:border-rose-500/50 transition-all"
                >
                  <div className="text-3xl mb-4">🎯</div>
                  <h3 className="text-2xl font-bold mb-3 text-rose-400">Current Focus</h3>
                  <p className="text-[#a1a1aa] leading-relaxed">
                    Mastering advanced C programming including memory management, multithreading, 
                    performance optimization, and secure coding. Also learning Python and LaTeX 
                    for broader technical capabilities.
                  </p>
                </motion.div>
              </div>

              {/* Hobbies Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-8 rounded-2xl border border-rose-500/20 mb-12"
              >
                <h3 className="text-2xl font-bold mb-6 text-rose-400">🎮 Hobbies & Interests</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: '♟️', name: 'Chess', desc: 'Strategic thinking' },
                    { icon: '💪', name: 'Fitness', desc: 'Sports & health' },
                    { icon: '🎨', name: '3D Modeling', desc: 'Blender & design' },
                    { icon: '🎮', name: 'Gaming', desc: 'Game dev & play' }
                  ].map((hobby, index) => (
                    <div key={index} className="text-center p-4 bg-[#0a0a0b] rounded-xl">
                      <div className="text-4xl mb-2">{hobby.icon}</div>
                      <div className="font-semibold text-white mb-1">{hobby.name}</div>
                      <div className="text-sm text-[#a1a1aa]">{hobby.desc}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="flex justify-center">
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextChapter}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full text-lg transition-all hover:shadow-[0_0_30px_rgba(225,29,72,0.4)]"
                >
                  <span>Explore My Skills</span>
                  <motion.span
                    className="inline-block"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Chapter 3: Skills - Holographic 3D Cards */}
        <AnimatePresence mode="wait">
          {currentChapter === 3 && (
            <motion.section
              key="chapter3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl w-full text-center"
            >
              <header className="text-center mb-8">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-block text-sm font-semibold text-rose-500 tracking-[0.3em] uppercase mb-6"
                >
                  03
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent"
                >
                  Skills
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl text-[#a1a1aa]"
                >
                  Interact with holographic cards to explore my expertise
                </motion.p>
              </header>

              <div className="relative w-full h-[600px] md:h-[700px] mb-8 mx-auto" style={{ perspective: '1200px' }}>
                <div className="relative w-full h-full">
                  {skills.map((skill, index) => {
                    const col = index % 4
                    const row = Math.floor(index / 4)
                    const floatDelay = index * 0.15
                    const isHovered = hoveredCardIndex === index
                    const isSelected = selectedSkill?.name === skill.name

                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        className={`absolute cursor-pointer ${isHovered || isSelected ? 'z-20' : 'z-10'}`}
                        style={{
                          left: `${col * 25 + 2.5}%`,
                          top: `${row * 33.33 + 5}%`,
                          transform: 'translate(-50%, -50%)',
                          width: 'calc(25% - 40px)',
                          maxWidth: '200px',
                          pointerEvents: 'auto'
                        }}
                        onMouseEnter={() => setHoveredCardIndex(index)}
                        onMouseLeave={() => setHoveredCardIndex(null)}
                        onClick={() => handleSkillClick(skill)}
                      >
                        <motion.div
                          className="relative w-full aspect-[4/5] rounded-2xl border overflow-hidden"
                          style={{
                            background: 'linear-gradient(135deg, rgba(15, 15, 20, 0.95), rgba(25, 25, 35, 0.95))',
                            backdropFilter: 'blur(10px)',
                            transformStyle: 'preserve-3d',
                          }}
                          animate={{
                            rotateX: isHovered ? rotationX * 15 : 0,
                            rotateY: isHovered ? rotationY * 15 : 0,
                            scale: isHovered ? 1.05 : isSelected ? 1.1 : 1,
                            y: isHovered || isSelected ? -10 : 0,
                          }}
                          transition={{ duration: 0.1 }}
                          whileHover={{ 
                            boxShadow: isSelected 
                              ? '0 0 60px rgba(225, 29, 72, 0.6), 0 0 100px rgba(225, 29, 72, 0.3)'
                              : '0 0 30px rgba(225, 29, 72, 0.3)'
                          }}
                        >
                          {/* Holographic Effect */}
                          <motion.div
                            className="absolute inset-0 opacity-0"
                            style={{
                              background: 'linear-gradient(135deg, transparent 0%, rgba(225, 29, 72, 0.1) 25%, transparent 50%, rgba(225, 29, 72, 0.1) 75%, transparent 100%)',
                              backgroundSize: '200% 100%',
                            }}
                            animate={{
                              backgroundPosition: ['-200% center', '200% center'],
                              opacity: isHovered || isSelected ? 1 : 0
                            }}
                            transition={{
                              backgroundPosition: { duration: 3, repeat: Infinity, ease: 'linear' },
                              opacity: { duration: 0.3 }
                            }}
                          />

                          {/* Glowing Border */}
                          <motion.div
                            className="absolute inset-0 rounded-2xl opacity-0"
                            style={{
                              border: '2px solid transparent',
                              background: 'linear-gradient(135deg, rgba(225, 29, 72, 0.6), rgba(244, 63, 94, 0.3), rgba(225, 29, 72, 0.6))',
                              WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                              WebkitMaskComposite: 'xor',
                              maskComposite: 'exclude'
                            }}
                            animate={{ opacity: isHovered || isSelected ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                          />

                          {/* Card Glow */}
                          <motion.div
                            className="absolute inset-0 opacity-0"
                            style={{
                              background: 'radial-gradient(circle, rgba(225, 29, 72, 0.3), transparent 70%)',
                              filter: 'blur(20px)'
                            }}
                            animate={{ opacity: isHovered || isSelected ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                          />

                          {/* Card Content */}
                          <div className="relative z-10 h-full p-3 flex flex-col items-center justify-between" style={{ transform: 'translateZ(20px)' }}>
                            {/* Icon */}
                            <motion.div
                              className="text-4xl mb-2"
                              style={{ filter: 'drop-shadow(0 0 20px rgba(225, 29, 72, 0.5))' }}
                              animate={{ 
                                scale: isHovered ? 1.1 : 1,
                                filter: isHovered || isSelected ? 'drop-shadow(0 0 30px rgba(225, 29, 72, 0.8))' : 'drop-shadow(0 0 20px rgba(225, 29, 72, 0.5))'
                              }}
                              transition={{ duration: 0.3 }}
                            >
                              {skill.icon}
                            </motion.div>

                            {/* Skill Info */}
                            <div className="text-center mb-1">
                              <h3 className="text-sm font-bold text-rose-500 mb-1" style={{ textShadow: '0 0 10px rgba(225, 29, 72, 0.3)' }}>
                                {skill.name}
                              </h3>
                              <div className="text-[10px] font-semibold text-white/60 tracking-widest uppercase">
                                {skill.category}
                              </div>
                            </div>

                            {/* Level Badge */}
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-[8px] font-bold text-rose-500/70 tracking-widest uppercase">Level</span>
                              <span className="text-[10px] font-bold text-white px-2 py-0.5 rounded-full" style={{
                                background: 'rgba(225, 29, 72, 0.2)',
                                border: '1px solid rgba(225, 29, 72, 0.3)'
                              }}>
                                {skill.experience}
                              </span>
                            </div>
                          </div>

                          {/* Scanline Effect */}
                          <motion.div
                            className="absolute inset-0 opacity-0 pointer-events-none"
                            style={{
                              height: '2px',
                              background: 'linear-gradient(90deg, transparent, rgba(225, 29, 72, 0.6), transparent)'
                            }}
                            animate={{
                              top: ['0%', '100%', '0%'],
                              opacity: isHovered || isSelected ? [0, 0.8, 0] : 0
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut'
                            }}
                          />
                        </motion.div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

            {/* Skill Detail Popup - Outside cards container */}
            <AnimatePresence>
              {selectedSkill && (
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 30, scale: 0.9 }}
                  className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-6 rounded-2xl border border-rose-500/30 max-w-[450px] w-[90%] md:w-auto text-left shadow-2xl z-50 pointer-events-none"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-4xl">{selectedSkill.icon}</div>
                    <h3 className="text-2xl font-bold text-rose-400">{selectedSkill.name}</h3>
                  </div>
                  <p className="text-[#a1a1aa] mb-4 leading-relaxed">{selectedSkill.description}</p>
                  <div className="flex items-center gap-3 px-4 py-2 bg-[#0a0a0b] rounded-full">
                    <span className="text-rose-500">⚡</span>
                    <span className="text-[#a1a1aa]">Level:</span>
                    <span className="font-semibold text-white">{selectedSkill.experience}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-[#52525b] text-sm mb-6"
              >
                Hover and click on holographic cards to explore
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex justify-center"
              >
                <motion.button
                  onClick={nextChapter}
                  disabled={!skillInteracted}
                  whileHover={skillInteracted ? { scale: 1.05 } : {}}
                  whileTap={skillInteracted ? { scale: 0.95 } : {}}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full text-lg transition-all hover:shadow-[0_0_30px_rgba(225,29,72,0.4)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
                >
                  <span>View My Projects</span>
                  <motion.span
                    className="inline-block"
                    animate={skillInteracted ? { x: [0, 5, 0] } : {}}
                    transition={skillInteracted ? { duration: 1.5, repeat: Infinity } : {}}
                  >
                    →
                  </motion.span>
                </motion.button>
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Chapter 4: Projects */}
        <AnimatePresence mode="wait">
          {currentChapter === 4 && (
            <motion.section
              key="chapter4"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl w-full"
            >
              <header className="text-center mb-12">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-block text-sm font-semibold text-rose-500 tracking-[0.3em] uppercase mb-6"
                >
                  04
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent"
                >
                  Projects
                </motion.h2>
              </header>

              <div className="min-h-[450px] mb-12">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={currentProject}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] rounded-2xl p-8 border border-rose-500/20"
                  >
                    <div className="flex items-center gap-4 mb-8">
                      <div className="text-6xl">
                        {currentProject === 1 ? '🎮' : '🌐'}
                      </div>
                      <div>
                        <h3 className="text-3xl md:text-4xl font-bold text-rose-400">{projects[currentProject - 1].title}</h3>
                        <p className="text-[#a1a1aa] mt-1">
                          {currentProject === 1 ? 'C Programming' : 'Web Development'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid gap-6">
                      <div className="bg-[#0a0a0b] p-6 rounded-xl border border-rose-500/10">
                        <h4 className="text-sm font-semibold text-rose-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span>❓</span> Problem
                        </h4>
                        <p className="text-[#a1a1aa] leading-relaxed">{projects[currentProject - 1].problem}</p>
                      </div>
                      
                      <div className="bg-[#0a0a0b] p-6 rounded-xl border border-rose-500/10">
                        <h4 className="text-sm font-semibold text-rose-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span>💡</span> Solution
                        </h4>
                        <p className="text-[#a1a1aa] leading-relaxed">{projects[currentProject - 1].solution}</p>
                      </div>
                      
                      <div className="bg-[#0a0a0b] p-6 rounded-xl border border-rose-500/10">
                        <h4 className="text-sm font-semibold text-rose-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span>🎯</span> Outcome
                        </h4>
                        <p className="text-[#a1a1aa] leading-relaxed">{projects[currentProject - 1].outcome}</p>
                      </div>
                      
                      <div className="bg-[#0a0a0b] p-6 rounded-xl border border-rose-500/10">
                        <h4 className="text-sm font-semibold text-rose-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                          <span>🚀</span> Next Steps
                        </h4>
                        <p className="text-[#a1a1aa] leading-relaxed">{projects[currentProject - 1].nextSteps}</p>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-center gap-6 mb-12">
                <motion.button
                  onClick={() => setCurrentProject(p => Math.max(1, p - 1))}
                  disabled={currentProject === 1}
                  whileHover={currentProject !== 1 ? { scale: 1.05 } : {}}
                  whileTap={currentProject !== 1 ? { scale: 0.95 } : {}}
                  className="px-6 py-3 bg-[#121214] border border-rose-500/30 text-white font-semibold rounded-full hover:bg-[#1a1a1e] hover:border-rose-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  ← Previous
                </motion.button>
                
                <div className="flex gap-3">
                  {Array.from({ length: totalProjects }, (_, i) => (
                    <motion.button
                      key={i}
                      onClick={() => setCurrentProject(i + 1)}
                      className={`relative w-3 h-3 rounded-full transition-all ${
                        currentProject === i + 1 ? 'bg-rose-500' : 'bg-[#27272a]'
                      }`}
                      whileHover={{ scale: 1.3 }}
                      aria-label={`Project ${i + 1}`}
                    >
                      {currentProject === i + 1 && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-rose-500"
                          animate={{
                            scale: [1, 2],
                            opacity: [1, 0]
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeOut"
                          }}
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
                
                <motion.button
                  onClick={() => setCurrentProject(p => Math.min(totalProjects, p + 1))}
                  disabled={currentProject === totalProjects}
                  whileHover={currentProject !== totalProjects ? { scale: 1.05 } : {}}
                  whileTap={currentProject !== totalProjects ? { scale: 0.95 } : {}}
                  className="px-6 py-3 bg-[#121214] border border-rose-500/30 text-white font-semibold rounded-full hover:bg-[#1a1a1e] hover:border-rose-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Next →
                </motion.button>
              </div>

              <div className="flex justify-center">
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextChapter}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full text-lg transition-all hover:shadow-[0_0_30px_rgba(225,29,72,0.4)]"
                >
                  <span>My Mindset</span>
                  <motion.span
                    className="inline-block"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Chapter 5: Mind */}
        <AnimatePresence mode="wait">
          {currentChapter === 5 && (
            <motion.section
              key="chapter5"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl w-full"
            >
              <header className="text-center mb-12">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-block text-sm font-semibold text-rose-500 tracking-[0.3em] uppercase mb-6"
                >
                  05
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent"
                >
                  My Mindset
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl text-[#a1a1aa]"
                >
                  Thoughts, reflections, and lessons learned
                </motion.p>
              </header>

              <div className="space-y-8 mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-8 rounded-2xl border border-rose-500/20"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-3xl">🎓</div>
                    <h3 className="text-2xl font-bold text-rose-400">On Learning</h3>
                  </div>
                  <p className="text-[#a1a1aa] leading-relaxed mb-4">
                    Programming isn't just about writing code—it's about understanding systems, solving problems, 
                    and continuously improving. Every bug I encounter and every challenge I face is an opportunity 
                    to learn something new.
                  </p>
                  <p className="text-[#a1a1aa] leading-relaxed">
                    Whether I'm debugging memory leaks in C or learning new Python libraries, 
                    I approach each challenge with curiosity and persistence. The journey is just as 
                    important as the destination.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-8 rounded-2xl border-2 border-rose-500"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-3xl">💡</div>
                    <h3 className="text-2xl font-bold text-rose-400">A Challenge & Its Lesson</h3>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                        <span>⚠️</span> The Challenge
                      </h4>
                      <p className="text-[#a1a1aa] leading-relaxed">
                        When I started learning C, understanding memory management was incredibly difficult. 
                        I struggled with pointers, segmentation faults, and memory leaks. Many of my early 
                        game projects crashed because I didn't properly allocate and free memory. It was frustrating 
                        and made me question if I had what it takes to be a programmer.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                        <span>✨</span> The Lesson
                      </h4>
                      <p className="text-[#a1a1aa] leading-relaxed">
                        Through persistence and countless debugging sessions, I learned that understanding memory 
                        management is fundamental to being a good programmer. These struggles taught me patience, 
                        attention to detail, and the importance of understanding how computers actually work 
                        at a low level. Now, what once seemed impossible has become second nature.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 }}
                  className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] p-8 rounded-2xl border border-rose-500/20"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-3xl">🎯</div>
                    <h3 className="text-2xl font-bold text-rose-400">On Growth</h3>
                  </div>
                  <p className="text-[#a1a1aa] leading-relaxed mb-4">
                    I believe in setting ambitious goals and working consistently toward them. From building 
                    16 games in C to mastering LaTeX certification, I approach every new skill with 
                    dedication and enthusiasm.
                  </p>
                  <p className="text-[#a1a1aa] leading-relaxed">
                    Every project I complete, every concept I master, brings me one step closer to 
                    becoming the engineer I aspire to be. And the best part? The journey never ends—there's 
                    always something new to learn and create.
                  </p>
                </motion.div>
              </div>

              <div className="flex justify-center">
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextChapter}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full text-lg transition-all hover:shadow-[0_0_30px_rgba(225,29,72,0.4)]"
                >
                  <span>Get In Touch</span>
                  <motion.span
                    className="inline-block"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Chapter 6: Contact */}
        <AnimatePresence mode="wait">
          {currentChapter === 6 && (
            <motion.section
              key="chapter6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl w-full"
            >
              <header className="text-center mb-12">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-block text-sm font-semibold text-rose-500 tracking-[0.3em] uppercase mb-6"
                >
                  06
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent"
                >
                  Let's Connect
                </motion.h2>
              </header>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-[#121214] to-[#1a1a1e] rounded-2xl overflow-hidden max-w-xl mx-auto mb-12 shadow-2xl border border-rose-500/20"
              >
                <div className="flex items-center gap-2 p-4 bg-[#0a0a0b] border-b border-rose-500/10">
                  <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-4 text-sm text-[#52525b] font-mono">connection.sh</span>
                </div>
                
                <div className="p-6 font-mono min-h-[280px]">
                  <div className="space-y-2 mb-6">
                    <p className="text-[#a1a1aa]">{`> Initializing connection protocol...`}</p>
                    <p className="text-[#a1a1aa]">{`> Verifying user intent...`}</p>
                    <p className="text-green-500">{`> Intent verified.`}</p>
                    <p className="text-[#a1a1aa]">{`> Ready to establish connection.`}</p>
                    
                    {terminalLines.map((line, index) => (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={line.type === 'success' ? 'text-green-500' : 'text-[#a1a1aa]'}
                      >
                        {line.text}
                      </motion.p>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-2 mt-4">
                    <span className="text-rose-500">$</span>
                    {!contactUnlocked && (
                      <motion.button
                        onClick={unlockContact}
                        disabled={contactUnlocked}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="text-white hover:text-rose-500 transition-colors disabled:opacity-50"
                      >
                        unlock_contact()
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>

              <AnimatePresence>
                {contactUnlocked && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-4 mb-12"
                  >
                    <motion.a
                      href="mailto:Adilerrabhy133@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="flex items-center gap-4 p-6 bg-gradient-to-r from-[#121214] to-[#1a1a1e] rounded-2xl border border-rose-500/20 hover:border-rose-500/50 transition-all group"
                    >
                      <div className="text-4xl group-hover:scale-110 transition-transform">✉️</div>
                      <div>
                        <div className="text-sm text-rose-500 mb-1">Email</div>
                        <div className="text-white text-lg">Adilerrabhy133@gmail.com</div>
                      </div>
                    </motion.a>
                    
                    <motion.a
                      href="https://github.com/AYANOKOJI133"
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="flex items-center gap-4 p-6 bg-gradient-to-r from-[#121214] to-[#1a1a1e] rounded-2xl border border-rose-500/20 hover:border-rose-500/50 transition-all group"
                    >
                      <div className="text-4xl group-hover:scale-110 transition-transform">🐙</div>
                      <div>
                        <div className="text-sm text-rose-500 mb-1">GitHub</div>
                        <div className="text-white text-lg">github.com/AYANOKOJI133</div>
                      </div>
                    </motion.a>
                    
                    <motion.a
                      href="https://www.linkedin.com/in/adil-errabhy-81307932a/"
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.1 }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className="flex items-center gap-4 p-6 bg-gradient-to-r from-[#121214] to-[#1a1a1e] rounded-2xl border border-rose-500/20 hover:border-rose-500/50 transition-all group"
                    >
                      <div className="text-4xl group-hover:scale-110 transition-transform">💼</div>
                      <div>
                        <div className="text-sm text-rose-500 mb-1">LinkedIn</div>
                        <div className="text-white text-lg">linkedin.com/in/adil-errabhy-81307932a</div>
                      </div>
                    </motion.a>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {contactUnlocked && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 1.7 }}
                      className="text-6xl mb-6"
                    >
                      🎉
                    </motion.div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent">
                      Journey Complete!
                    </h3>
                    <p className="text-xl text-[#a1a1aa] mb-2">
                      Thank you for exploring my portfolio
                    </p>
                    <p className="text-lg text-[#52525b]">
                      Let's create something amazing together
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Keyboard hint */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: isJourneyStarted ? 0 : 100, opacity: isJourneyStarted ? 1 : 0 }}
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-2 text-[#52525b] text-xs z-50"
      >
        <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-2 bg-[#121214] border border-rose-500/20 rounded text-xs font-medium text-rose-400">←</span>
        <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-2 bg-[#121214] border border-rose-500/20 rounded text-xs font-medium text-rose-400">→</span>
        <span>or Arrow Keys to navigate</span>
      </motion.div>
    </div>
  )
}

// Type definitions
interface Skill {
  name: string
  description: string
  experience: string
  category: string
  icon: string
}

interface Project {
  title: string
  problem: string
  solution: string
  outcome: string
  nextSteps: string
}

interface TerminalLine {
  text: string
  type: 'normal' | 'success' | 'error'
}


interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
}
