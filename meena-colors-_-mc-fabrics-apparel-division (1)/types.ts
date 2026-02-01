// Add React import to define the React namespace for ReactNode.
import React from 'react';

export interface CapabilityItem {
  title: string;
  description: string;
  items: string[];
  image: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ServiceFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}