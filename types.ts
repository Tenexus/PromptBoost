export interface OptimizationOptions {
  addRole: boolean;
  forceStepByStep: boolean;
  forceStructuredOutput: boolean;
}

export interface PromptRequestPayload {
  originalPrompt: string;
  targetModel: string;
  taskType: string;
  tone: string;
  language: string;
  outputFormat: string;
  options: OptimizationOptions;
}

export interface OptimizedResult {
  optimizedPrompt: string;
  score: number;
  tips: string[];
  detectedLanguage: string;
  meta: {
    targetModel: string;
    taskType: string;
  };
}

export interface SelectOption {
  value: string;
  label: string;
}
