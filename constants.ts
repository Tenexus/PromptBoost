import { SelectOption } from './types';

export const API_BASE_URL = 'http://localhost:3001/api';

export const TARGET_MODELS: SelectOption[] = [
  { value: 'gemini', label: 'Google Gemini' },
  { value: 'chatgpt', label: 'OpenAI ChatGPT (GPT-4)' },
  { value: 'claude', label: 'Anthropic Claude 3' },
  { value: 'midjourney', label: 'Midjourney (Image)' },
  { value: 'dalle', label: 'DALL·E 3 (Image)' },
  { value: 'sora', label: 'Sora (Video)' },
  { value: 'other', label: 'Other / Generic LLM' },
];

export const TASK_TYPES: SelectOption[] = [
  { value: 'chatbot', label: 'General Chat / Q&A' },
  { value: 'coding', label: 'Coding / Debugging' },
  { value: 'marketing', label: 'Marketing Copy / SEO' },
  { value: 'image', label: 'Image Generation Prompt' },
  { value: 'video', label: 'Video Generation Prompt' },
  { value: 'data', label: 'Data Analysis / Extraction' },
  { value: 'academic', label: 'Academic Writing / Research' },
  { value: 'other', label: 'Other' },
];

export const TONES: SelectOption[] = [
  { value: 'neutral', label: 'Neutral / Objective' },
  { value: 'professional', label: 'Professional / Corporate' },
  { value: 'friendly', label: 'Friendly / Casual' },
  { value: 'humorous', label: 'Humorous / Witty' },
  { value: 'academic', label: 'Academic / Formal' },
  { value: 'persuasive', label: 'Persuasive / Sales' },
];

export const LANGUAGES: SelectOption[] = [
  { value: 'auto', label: 'Auto-Detect (Same as Input)' },
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'French' },
  { value: 'es', label: 'Spanish' },
  { value: 'de', label: 'German' },
];

export const OUTPUT_FORMATS: SelectOption[] = [
  { value: 'plain', label: 'Plain Text' },
  { value: 'markdown', label: 'Markdown' },
  { value: 'bullets', label: 'Bullet Points' },
  { value: 'json', label: 'JSON Structure' },
  { value: 'code', label: 'Code Block' },
];
