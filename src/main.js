import { createIcons, Menu, X, ChevronDown, ArrowUpRight, Zap, Code, Globe, Palette, Mail, Github, Twitter, Linkedin, MessageSquare, Send } from 'https://esm.sh/lucide';
import { GoogleGenAI } from 'https://esm.sh/@google/genai';

// --- Data ---
const PROJECTS = [
  {
    id: 1,
    title: "Aether Workspace",
    category: "AI / Product Design",
    year: "2024",
    image: "https://picsum.photos/seed/aether/1200/800",
    description: "A neural-powered creative environment for high-end conceptualization."
  },
  {
    id: 2,
    title: "Lumina OS",
    category: "Interface Design",
    year: "2023",
    image: "https://picsum.photos/seed/lumina/1200/800",
    description: "A minimal operating system focused on spatial computing and clarity."
  },
  {
    id: 3,
    title: "Chronos Engine",
    category: "Development",
    year: "2023",
    image: "https://picsum.photos/seed/chronos/1200/800",
    description: "High-performance rendering engine for real-time architectural visualization."
  },
  {
    id: 4,
    title: "Veridian Brand",
    category: "Branding / Identity",
    year: "2022",
    image: "https://picsum.photos/seed/veridian/1200/800",
    description: "Visual identity for a sustainable luxury fashion house."
  }
];

// --- Initialize Icons ---
const initIcons = () => {
  createIcons({
    icons: {
      Menu,
      X,
      ChevronDown,
      ArrowUpRight,
      Zap,
      Code,
      Globe,
      Palette,
      Mail,
      Github,
      Twitter,
      Linkedin,
      MessageSquare,
      Send
    }
  });
};

// --- Mobile Menu Logic ---
const initMenu = () => {
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const openMenu = () => {
    mobileMenu.classList.remove('hidden');
    setTimeout(() => {
      mobileMenu.classList.remove('opacity-0', 'translate-y-[-20px]');
    }, 10);
  };

  const closeMenu = () => {
    mobileMenu.classList.add('opacity-0', 'translate-y-[-20px]');
    setTimeout(() => {
      mobileMenu.classList.add('hidden');
    }, 300);
  };

  menuToggle?.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
};

// --- Project Injection ---
const initProjects = () => {
  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    PROJECTS.forEach((project, idx) => {
      const projectEl = document.createElement('div');
      projectEl.className = `project-card opacity-0 translate-y-[40px] transition-all duration-700 group flex flex-col ${idx % 2 !== 0 ? 'md:mt-32' : ''}`;
      
      projectEl.innerHTML = `
        <div class="relative aspect-[4/5] overflow-hidden rounded-2xl mb-8 bg-white/5">
          <img 
            src="${project.image}" 
            alt="${project.title}"
            class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
          <div class="absolute top-6 right-6">
            <div class="w-12 h-12 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <i data-lucide="arrow-up-right" class="w-6 h-6"></i>
            </div>
          </div>
        </div>
        
        <div class="flex justify-between items-start">
          <div>
            <p class="text-[10px] uppercase tracking-[0.2em] text-white/40 font-mono mb-2">${project.category}</p>
            <h3 class="text-3xl font-serif italic">${project.title}</h3>
          </div>
          <span class="text-xs font-mono text-white/20">${project.year}</span>
        </div>
        <p class="mt-4 text-white/40 text-sm leading-relaxed max-w-sm">
          ${project.description}
        </p>
      `;
      projectsGrid.appendChild(projectEl);
    });
  }
};

// --- Animations ---
const initAnimations = () => {
  // Entry Animations
  const logo = document.getElementById('logo');
  logo?.classList.remove('opacity-0', 'translate-x-[-20px]');

  const heroAnimates = document.querySelectorAll('.hero-animate');
  heroAnimates.forEach((el) => {
    el.classList.remove('opacity-0', 'translate-y-[20px]', 'translate-y-[40px]');
  });

  // Scroll Observer
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-[40px]', 'scale-90');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.project-card, #contact-content').forEach(el => {
    observer.observe(el);
  });
};

// --- Chatbot Logic ---
const initChatbot = () => {
  const chatToggle = document.getElementById('chat-toggle');
  const chatClose = document.getElementById('chat-close');
  const chatWindow = document.getElementById('chat-window');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');

  let chatOpen = false;
  let aiSession = null;

  const toggleChat = () => {
    chatOpen = !chatOpen;
    if (chatOpen) {
      chatWindow.classList.remove('hidden');
      setTimeout(() => {
        chatWindow.classList.remove('opacity-0', 'translate-y-10');
      }, 10);
    } else {
      chatWindow.classList.add('opacity-0', 'translate-y-10');
      setTimeout(() => {
        chatWindow.classList.add('hidden');
      }, 300);
    }
  };

  const addMessage = (text, isUser = false) => {
    const messageDiv = document.createElement('div');
    messageDiv.className = `flex flex-col gap-1 ${isUser ? 'items-end ml-auto' : 'items-start mr-auto'} max-w-[80%]`;
    
    messageDiv.innerHTML = `
      <div class="${isUser ? 'bg-emerald-500 text-black' : 'bg-white/5 text-white/80'} p-3 rounded-2xl ${isUser ? 'rounded-tr-none' : 'rounded-tl-none'} text-sm">
        ${text}
      </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const handleChat = async (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, true);
    chatInput.value = '';

    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'flex flex-col gap-1 max-w-[80%] opacity-50';
    typingDiv.innerHTML = '<div class="bg-white/5 p-3 rounded-2xl rounded-tl-none text-xs italic">Thinking...</div>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      if (!aiSession) {
        // Using the provided API key directly for the chatbot
        const ai = new GoogleGenAI({ apiKey: "AIzaSyBJepiEKceyQNObQ_Pbik9bdJa6ex5SP4A" });
        aiSession = ai.chats.create({
          model: "gemini-3-flash-preview",
          config: {
            systemInstruction: "You are Lumina, a creative AI assistant for a high-end design portfolio. You are minimal, sophisticated, and helpful. You know about the projects: Aether Workspace (AI/Product Design), Lumina OS (Interface Design), Chronos Engine (Development), and Veridian Brand (Branding). Keep responses concise and elegant.",
          },
        });
      }

      const response = await aiSession.sendMessage({ message });
      chatMessages.removeChild(typingDiv);
      addMessage(response.text);
    } catch (error) {
      console.error('AI Error:', error);
      chatMessages.removeChild(typingDiv);
      addMessage("I'm sorry, I'm having trouble connecting right now. Please try again later.");
    }
  };

  chatToggle?.addEventListener('click', toggleChat);
  chatClose?.addEventListener('click', toggleChat);
  chatForm?.addEventListener('submit', handleChat);
};

// --- Main Init ---
const init = () => {
  initProjects();
  initIcons();
  initMenu();
  initAnimations();
  initChatbot();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
