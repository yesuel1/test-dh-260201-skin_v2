import * as Icons from 'lucide-react';

export function getIcon(iconName: string) {
  const Icon = (Icons as any)[iconName];
  return Icon || Icons.Circle;
}
