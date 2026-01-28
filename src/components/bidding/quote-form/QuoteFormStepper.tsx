import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface Step {
  id: number;
  title: string;
  description: string;
}

interface QuoteFormStepperProps {
  steps: Step[];
  currentStep: number;
}

export function QuoteFormStepper({ steps, currentStep }: QuoteFormStepperProps) {
  return (
    <div className="flex items-center justify-between px-2">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center flex-1">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all',
                currentStep > step.id
                  ? 'bg-emerald-500 text-white'
                  : currentStep === step.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {currentStep > step.id ? (
                <Check className="w-4 h-4" />
              ) : (
                step.id
              )}
            </div>
            <div className="hidden sm:block">
              <div
                className={cn(
                  'text-sm font-medium',
                  currentStep >= step.id
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                )}
              >
                {step.title}
              </div>
              <div className="text-xs text-muted-foreground">{step.description}</div>
            </div>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                'flex-1 h-0.5 mx-4',
                currentStep > step.id ? 'bg-emerald-500' : 'bg-muted'
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
