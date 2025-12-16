'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, Cpu, Shield, Zap, Brain, Settings } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Advanced Capabilities',
  sectionSubtitle: 'Discover the powerful features that make our robotic systems industry leaders',
  features: [
    {
      id: 'ai-intelligence',
      icon: 'Brain',
      title: 'AI-Powered Intelligence',
      description:
        'Advanced machine learning algorithms enable autonomous decision-making and adaptive behavior in complex environments.',
      badge: 'Core Technology',
    },
    {
      id: 'precision-control',
      icon: 'Settings',
      title: 'Precision Control Systems',
      description:
        'Sub-millimeter accuracy with real-time feedback loops for the most demanding industrial applications.',
      badge: 'Hardware',
    },
    {
      id: 'safety-protocols',
      icon: 'Shield',
      title: 'Advanced Safety Protocols',
      description:
        'Multi-layered safety systems with collision detection, emergency stops, and human-robot collaboration features.',
      badge: 'Safety First',
    },
    {
      id: 'high-performance',
      icon: 'Zap',
      title: 'High-Performance Computing',
      description:
        'Edge computing capabilities with real-time processing for instant response and minimal latency.',
      badge: 'Performance',
    },
    {
      id: 'modular-design',
      icon: 'Bot',
      title: 'Modular Architecture',
      description:
        'Flexible, scalable design allows for easy customization and integration across diverse industrial workflows.',
      badge: 'Flexibility',
    },
    {
      id: 'smart-integration',
      icon: 'Cpu',
      title: 'Smart System Integration',
      description:
        'Seamless connectivity with existing infrastructure through IoT protocols and cloud-based management.',
      badge: 'Integration',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const getIcon = (iconName: string) => {
  const icons = {
    Brain,
    Settings,
    Shield,
    Zap,
    Bot,
    Cpu,
  };
  const IconComponent = icons[iconName as keyof typeof icons] || Bot;
  return IconComponent;
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => {
            const IconComponent = getIcon(feature.icon);

            return (
              <Card
                key={feature.id}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
              >
                <CardContent className="p-8">
                  {/* Icon and Badge */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>

                  {/* Hover Effect Line */}
                  <div className="mt-6 h-1 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Accent */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-8 h-px bg-border" />
            <span>Powered by Advanced Robotics Technology</span>
            <div className="w-8 h-px bg-border" />
          </div>
        </div>
      </div>
    </section>
  );
}
