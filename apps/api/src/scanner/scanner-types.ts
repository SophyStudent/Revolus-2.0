// Enhanced type definitions for backend scanner results
export interface EducationalContent {
    title: string;
    explanation: string;
    impact: 'critical' | 'high' | 'medium' | 'low';
    learnMoreUrl?: string;
}

export interface FixStep {
    order: number;
    instruction: string;
    platform?: 'wordpress' | 'shopify' | 'nextjs' | 'apache' | 'nginx' | 'custom' | 'all';
    warning?: string;
}

export interface CodeExample {
    language: string;
    code: string;
    description: string;
    platform?: string;
}

export interface FixRecommendation {
    title: string;
    description: string;
    steps: FixStep[];
    codeExamples?: CodeExample[];
    difficulty: 'easy' | 'medium' | 'hard';
    estimatedTime: string;
}

export interface ScannerCheck {
    key: string;
    passed: boolean;
    educational: EducationalContent;
    finding?: string;
    fix?: FixRecommendation;
}
