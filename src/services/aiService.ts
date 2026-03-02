import { generateRitualSuggestions } from './geminiService';
import { Ritual, RitualLog } from '../types';

export interface ProgressAnalysis {
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  overallScore: number;
}

export const analyzeProgress = async (
  rituals: Ritual[],
  logs: RitualLog[]
): Promise<ProgressAnalysis> => {
  // Calculate basic metrics
  const completionRate = rituals.length > 0
    ? (logs.length / (rituals.length * 30)) * 100
    : 0;

  const avgStreak = rituals.length > 0
    ? rituals.reduce((sum, r) => sum + (r.streak || 0), 0) / rituals.length
    : 0;

  const recentLogs = logs.filter(log => {
    const logDate = new Date(log.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return logDate >= weekAgo;
  });

  const weeklyCompletionRate = rituals.length > 0
    ? (recentLogs.length / (rituals.length * 7)) * 100
    : 0;

  // Generate analysis
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const recommendations: string[] = [];

  if (completionRate >= 80) {
    strengths.push('Excellent general completion rate');
  } else if (completionRate < 50) {
    weaknesses.push('Completion rate below target');
    recommendations.push('Consider reducing the number of rituals or adjusting their difficulty');
  }

  if (avgStreak >= 7) {
    strengths.push('Consistent and durable streaks');
  } else if (avgStreak < 3) {
    weaknesses.push('Short streaks, difficulty maintaining consistency');
    recommendations.push('Focus on completing at least one ritual daily to build momentum');
  }

  if (weeklyCompletionRate >= 80) {
    strengths.push('Excellent performance last week');
  } else {
    weaknesses.push('Weekly performance needs improvement');
    recommendations.push('Set daily reminders for your most important rituals');
  }

  const overallScore = Math.round(
    (completionRate * 0.4 + (avgStreak / 10) * 30 + weeklyCompletionRate * 0.3)
  );

  return {
    strengths,
    weaknesses,
    recommendations,
    overallScore: Math.min(100, Math.max(0, overallScore)),
  };
};

export const getMotivationalMessage = async (): Promise<string> => {
  const messages = [
    'Discipline is the key to freedom. Each completed ritual brings you closer.',
    'Small consistent steps overcome sporadic big jumps.',
    'Your future is built today, ritual by ritual.',
    'Excellence is not an act, but a habit. Continue.',
    'Each day is a new opportunity to be better than yesterday.',
  ];

  return messages[Math.floor(Math.random() * messages.length)];
};

export const generatePersonalizedRituals = async (
  goal: string,
  currentRituals: Ritual[]
): Promise<any[]> => {
  const suggestions = await generateRitualSuggestions(goal);
  
  const existingTitles = currentRituals.map(r => r.title.toLowerCase());
  return suggestions.filter(s => 
    !existingTitles.some(title => title.includes(s.title.toLowerCase().substring(0, 5)))
  );
};
