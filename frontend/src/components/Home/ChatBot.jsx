import React, { useEffect, useRef, useState } from "react";
import { HiOutlineSparkles } from "react-icons/hi2";
import { IoSend, IoClose } from "react-icons/io5";
import { BsChatDotsFill } from "react-icons/bs";

/**
 * Lightweight, rule-based support assistant for HireSphere.
 * Matches user input against intents and replies with helpful answers.
 * No external API required.
 */

const INTENTS = [
  {
    id: "greet",
    patterns: ["hi", "hello", "hey", "yo", "hola", "good morning", "good evening"],
    reply:
      "Hey there! 👋 I'm Sphere, your HireSphere assistant. How can I help you today?",
  },
  {
    id: "thanks",
    patterns: ["thanks", "thank you", "thx", "ty", "appreciate"],
    reply: "You're very welcome! Anything else I can help with?",
  },
  {
    id: "bye",
    patterns: ["bye", "goodbye", "see you", "cya", "later"],
    reply: "Goodbye! Wishing you success on your hiring journey. 🚀",
  },
  {
    id: "signup",
    patterns: [
      "sign up",
      "signup",
      "register",
      "create account",
      "new account",
      "join",
    ],
    reply:
      "Creating an account is easy! Click 'Register' from the login page, pick whether you're a Job Seeker or Employer, fill in your details, and you're in. Want me to take you there?",
    suggestions: ["Open registration", "Login instead"],
  },
  {
    id: "login",
    patterns: ["login", "log in", "sign in", "signin"],
    reply:
      "Head to the login page, choose your role (Job Seeker or Employer), then enter your email and password. Forgot your password? I can guide you through resetting it.",
    suggestions: ["Forgot password", "Open registration"],
  },
  {
    id: "forgot_password",
    patterns: [
      "forgot password",
      "reset password",
      "can't log in",
      "cant login",
      "lost password",
    ],
    reply:
      "No worries! Please contact our support team at support@hiresphere.com and we'll send you a secure reset link within minutes.",
  },
  {
    id: "apply",
    patterns: ["apply", "how to apply", "applying", "submit application"],
    reply:
      "To apply for a job: 1) Log in as a Job Seeker, 2) Open 'All Jobs' from the navbar, 3) Click any role to see details, 4) Hit 'Apply Now' and fill in your application. ✅",
    suggestions: ["Browse jobs", "Track my applications"],
  },
  {
    id: "post_job",
    patterns: [
      "post a job",
      "post job",
      "create job",
      "hire",
      "hiring",
      "list a job",
      "publish job",
    ],
    reply:
      "Employers can post a job in seconds. Log in with an Employer account, click 'Post a Job' in the navbar, fill in the title, description, salary, and location, then publish. Want to know more about employer features?",
    suggestions: ["Employer benefits", "Pricing"],
  },
  {
    id: "track",
    patterns: [
      "track application",
      "my applications",
      "status",
      "application status",
    ],
    reply:
      "Open 'My Applications' from the navbar to see every role you've applied to and its current status — all in one tidy view.",
  },
  {
    id: "pricing",
    patterns: ["price", "pricing", "cost", "fees", "is it free", "free"],
    reply:
      "Good news — HireSphere is completely free for Job Seekers. Employers can post jobs at no cost during our launch phase. Premium tools coming soon!",
  },
  {
    id: "support",
    patterns: ["contact", "support", "help", "email", "talk to human", "agent"],
    reply:
      "I'm happy to help! For anything I can't answer, reach our team at support@hiresphere.com — we usually reply within a few hours.",
  },
  {
    id: "what_is",
    patterns: [
      "what is hiresphere",
      "about hiresphere",
      "what is this",
      "what do you do",
      "what does hiresphere do",
    ],
    reply:
      "HireSphere is a modern hiring platform that connects ambitious talent with leading companies. Job seekers discover great roles; employers find great people — all in one place.",
  },
  {
    id: "employer_benefits",
    patterns: ["employer", "benefits", "for employers", "why employer"],
    reply:
      "Employers on HireSphere get: 🚀 unlimited job posts during launch, 📥 real-time applicant tracking, 📄 resume previews, and 🔔 instant notifications when new candidates apply.",
  },
  {
    id: "remote",
    patterns: ["remote", "work from home", "wfh", "remote jobs"],
    reply:
      "Yes! Many companies on HireSphere offer remote and hybrid roles. Browse 'All Jobs' and filter for the ones tagged as remote.",
  },
  {
    id: "resume",
    patterns: ["resume", "cv", "upload resume"],
    reply:
      "You can attach your resume when applying to a job. Make sure it's a clear, up-to-date PDF or image for the best chances of standing out.",
  },
];

const QUICK_REPLIES = [
  "How do I apply?",
  "Post a job",
  "Forgot password",
  "Contact support",
];

const FALLBACK = {
  reply:
    "I'm not 100% sure I got that, but I'd love to help! You can ask me about creating an account, applying for jobs, posting a role, or tracking applications. You can also email support@hiresphere.com.",
  suggestions: ["How do I apply?", "Post a job", "Contact support"],
};

const matchIntent = (text) => {
  const lower = text.toLowerCase().trim();
  if (!lower) return null;
  let best = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    for (const pattern of intent.patterns) {
      if (lower.includes(pattern)) {
        const score = pattern.length;
        if (score > bestScore) {
          best = intent;
          bestScore = score;
        }
      }
    }
  }
  return best;
};

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm Sphere — your HireSphere assistant. Ask me anything about finding jobs, hiring, or your account.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [quickReplies, setQuickReplies] = useState(QUICK_REPLIES);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const send = (rawText) => {
    const text = (rawText ?? input).trim();
    if (!text) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);

    const intent = matchIntent(text);
    const response = intent || FALLBACK;

    const delay = 500 + Math.min(900, text.length * 18);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: response.reply }]);
      setTyping(false);
      if (response.suggestions && response.suggestions.length) {
        setQuickReplies(response.suggestions);
      } else if (!intent) {
        setQuickReplies(FALLBACK.suggestions);
      } else {
        setQuickReplies(QUICK_REPLIES);
      }
    }, delay);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    send();
  };

  return (
    <>
      {open && (
        <div
          className="chatbot-window"
          role="dialog"
          aria-label="HireSphere support chat"
        >
          <div className="chatbot-header">
            <div className="info">
              <div className="avatar">
                <HiOutlineSparkles />
              </div>
              <div>
                <div className="title">Sphere · Support</div>
                <div className="status">
                  <span className="dot"></span>
                  <span>Online · replies instantly</span>
                </div>
              </div>
            </div>
            <button
              className="close-btn"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              <IoClose />
            </button>
          </div>

          <div className="chatbot-messages" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-msg ${m.role}`}>
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="chatbot-typing" aria-label="Sphere is typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}
          </div>

          {quickReplies && quickReplies.length > 0 && (
            <div className="chatbot-quickreplies">
              {quickReplies.map((q) => (
                <button key={q} onClick={() => send(q)} disabled={typing}>
                  {q}
                </button>
              ))}
            </div>
          )}

          <form className="chatbot-input" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Type your question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={typing}
            />
            <button type="submit" disabled={typing || !input.trim()} aria-label="Send">
              <IoSend />
            </button>
          </form>
        </div>
      )}

      <button
        className="chatbot-fab"
        aria-label={open ? "Close support chat" : "Open support chat"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <IoClose /> : <BsChatDotsFill />}
      </button>
    </>
  );
};

export default ChatBot;
