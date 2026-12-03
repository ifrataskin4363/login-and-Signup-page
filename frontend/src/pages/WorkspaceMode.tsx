import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PenTool,
  Code2,
  BookOpen,
  ArrowRight,
  Sparkles,
  Send,
  type LucideIcon,
} from 'lucide-react';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { Badge } from '../components/ui/Badge';
import { ROUTES } from '../constants/routes';

export type WorkspaceModeType = 'writing' | 'coding' | 'learning';

interface ModeTemplate {
  title: string;
  description: string;
  prompt: string;
}

interface ModeConfig {
  badge: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  placeholder: string;
  icon: LucideIcon;
  iconGradient: string;
  templates: ModeTemplate[];
}

const MODE_CONFIG: Record<WorkspaceModeType, ModeConfig> = {
  writing: {
    badge: 'Writing Studio',
    title: 'Craft Clear, Structured Writing.',
    subtitle:
      'Draft articles, technical docs, crisp emails, and creative narratives with focused starting prompts.',
    actionLabel: 'Write Something',
    placeholder: 'Describe what you want to write, your audience, and preferred tone...',
    icon: PenTool,
    iconGradient: 'from-violet-600 to-brand-600',
    templates: [
      {
        title: 'Structured Article Outline',
        description: 'Turn a rough topic into an introduction, key sections, and takeaway points.',
        prompt: 'Create a clear article outline with key sections and takeaways about: ',
      },
      {
        title: 'Refine & Tighten Copy',
        description: 'Improve clarity, rhythm, and tone while preserving your original message.',
        prompt: 'Rewrite this draft so it is concise, clear, and engaging:\n\n',
      },
      {
        title: 'Product Launch Note',
        description: 'Draft an announcement highlighting benefits, use cases, and next steps.',
        prompt: 'Write a crisp product announcement summarizing user benefits for: ',
      },
      {
        title: 'Executive Brief',
        description: 'Distill project updates into goals, decisions, risks, and action items.',
        prompt: 'Summarize these notes into a structured executive brief:\n\n',
      },
    ],
  },
  coding: {
    badge: 'Coding Assistant',
    title: 'Build, Debug, and Refactor Faster.',
    subtitle:
      'Analyze errors, design clean module boundaries, and prepare clear engineering prompts.',
    actionLabel: 'Help Me Code',
    placeholder: 'Paste an error message, describe a component, or outline an API design...',
    icon: Code2,
    iconGradient: 'from-brand-600 to-sky-500',
    templates: [
      {
        title: 'Root-Cause Error Analysis',
        description: 'Break down stack traces into likely causes and targeted verification steps.',
        prompt: 'Analyze this error and explain the likely root cause and fix:\n\n',
      },
      {
        title: 'Clean Component Refactor',
        description: 'Simplify nested logic into reusable helpers with strong TypeScript types.',
        prompt: 'Suggest a clean, maintainable refactor for this TypeScript module:\n\n',
      },
      {
        title: 'REST / FastAPI Endpoint Plan',
        description: 'Design request/response schemas, validation rules, and error codes.',
        prompt: 'Design request/response Pydantic schemas and error cases for: ',
      },
      {
        title: 'Unit Test Checklist',
        description: 'Identify happy paths, boundary conditions, and regression edge cases.',
        prompt: 'List high-value unit test cases and edge cases to cover for: ',
      },
    ],
  },
  learning: {
    badge: 'Learning Space',
    title: 'Understand Complex Topics Clearly.',
    subtitle:
      'Break down unfamiliar concepts into intuitive mental models, comparisons, and study steps.',
    actionLabel: 'Learn Something New',
    placeholder: 'Enter any topic, framework, or concept you want explained step by step...',
    icon: BookOpen,
    iconGradient: 'from-indigo-600 to-violet-500',
    templates: [
      {
        title: 'First-Principles Explanation',
        description: 'Start with intuition and build up to technical depth at your own pace.',
        prompt: 'Explain this concept from first principles with a concrete example: ',
      },
      {
        title: 'Structured Study Roadmap',
        description: 'Organize a topic into milestones, key concepts, and hands-on exercises.',
        prompt: 'Create a structured 7-day learning roadmap with practice tasks for: ',
      },
      {
        title: 'Side-by-Side Comparison',
        description: 'Compare two approaches across tradeoffs, performance, and ideal use cases.',
        prompt: 'Compare these two technologies with practical tradeoffs and when to use each: ',
      },
      {
        title: 'Active Recall Quiz',
        description: 'Test your comprehension with short conceptual questions and explanations.',
        prompt: 'Create 5 conceptual check-in questions (with answers hidden below) on: ',
      },
    ],
  },
};

interface WorkspaceModeProps {
  mode: WorkspaceModeType;
}

export const WorkspaceMode: React.FC<WorkspaceModeProps> = ({ mode }) => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const config = MODE_CONFIG[mode];
  const ModeIcon = config.icon;

  const launchInAssistant = (promptText: string) => {
    const cleaned = promptText.trim();
    navigate(ROUTES.CHAT, {
      state: {
        initialPrompt: cleaned || undefined,
        selectedAction: config.actionLabel,
      },
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim()) {
      return;
    }
    launchInAssistant(prompt);
  };

  return (
    <div className="space-y-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <SurfaceCard
          elevated
          className="relative overflow-hidden border-brand-100/80 bg-gradient-to-br from-white via-white to-brand-50/70 p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <Badge variant="brand" icon={<Sparkles className="w-3.5 h-3.5" />}>
                {config.badge}
              </Badge>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {config.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {config.subtitle}
              </p>
            </div>
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${config.iconGradient} text-white flex items-center justify-center shadow-lg shadow-brand-600/20 shrink-0`}
            >
              <ModeIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6">
            <div className="rounded-2xl border border-slate-200/90 bg-white/95 shadow-sm focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10 transition-all p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-end gap-2.5">
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={config.placeholder}
                aria-label={`${config.badge} prompt input`}
                className="w-full resize-none bg-transparent px-2 py-1 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!prompt.trim()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Open in AI Assistant</span>
              </button>
            </div>
          </form>
        </SurfaceCard>
      </motion.div>

      <div className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
          Starter Prompt Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {config.templates.map((template) => (
            <button
              key={template.title}
              type="button"
              onClick={() => launchInAssistant(template.prompt)}
              className="group text-left rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-xs hover:shadow-md hover:border-brand-300 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
                  {template.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {template.description}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600">
                <span>Use template</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkspaceMode;
