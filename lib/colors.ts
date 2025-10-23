import { GradientPair } from '../types';

export const colors = {
  // Light theme
  light: {
    background: '#FFFFFF',
    surface: '#F8F9FA',
    primary: '#007AFF',
    secondary: '#5856D6',
    accent: '#FF3B30',
    text: '#000000',
    textSecondary: '#6C757D',
    border: '#E9ECEF',
    success: '#34C759',
    warning: '#FF9500',
    error: '#FF3B30',
  },
  // Dark theme
  dark: {
    background: '#000000',
    surface: '#1C1C1E',
    primary: '#0A84FF',
    secondary: '#5E5CE6',
    accent: '#FF453A',
    text: '#FFFFFF',
    textSecondary: '#8E8E93',
    border: '#38383A',
    success: '#30D158',
    warning: '#FF9F0A',
    error: '#FF453A',
  },
};

export const gradients: GradientPair[] = [
  { start: '#E8F4FD', end: '#B8E6FF' }, // Soft Blue
  { start: '#F0F8E8', end: '#D4F1D4' }, // Soft Green
  { start: '#FFF2E8', end: '#FFE0B8' }, // Soft Orange
  { start: '#F8E8FF', end: '#E6B8FF' }, // Soft Purple
  { start: '#FFE8F0', end: '#FFB8D4' }, // Soft Pink
  { start: '#E8FFF0', end: '#B8FFD4' }, // Soft Mint
  { start: '#FFF8E8', end: '#FFE6B8' }, // Soft Yellow
  { start: '#F0E8FF', end: '#D4B8FF' }, // Soft Lavender
  { start: '#E8F8FF', end: '#B8E6FF' }, // Soft Sky Blue
  { start: '#F8FFE8', end: '#E6FFB8' }, // Soft Lime
];

export const getRandomGradient = (): GradientPair => {
  return gradients[Math.floor(Math.random() * gradients.length)];
};

export const getGradientByIndex = (index: number): GradientPair => {
  return gradients[index % gradients.length];
};
