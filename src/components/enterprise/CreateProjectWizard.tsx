import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, ChevronRight, ChevronLeft, Rocket } from 'lucide-react';
import { WizardStep1 } from './wizard/WizardStep1';
import { WizardStep2 } from './wizard/WizardStep2';
import { WizardStep3 } from './wizard/WizardStep3';
import { WizardStep4 } from './wizard/WizardStep4';

interface CreateProjectWizardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const steps = [
  { id: 1, title: '项目基础信息', subtitle: '项目是什么' },
  { id: 2, title: '规则与评标方式', subtitle: '怎么选酒店' },
  { id: 3, title: '酒店范围与批次', subtitle: '找谁来参与' },
  { id: 4, title: '确认与启动', subtitle: '让项目跑起来' },
];

export function CreateProjectWizard({ open, onOpenChange }: CreateProjectWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Project Basics
    projectName: '',
    year: '2026',
    projectType: 'new',
    description: '',
    // Step 2: Template Selection
    template: 'quick',
    // Step 3: Rules & Evaluation
    redlineBreakfast: true,
    redlineLRA: true,
    redlineNoDeposit: false,
    weightPrice: 40,
    weightService: 30,
    weightFacility: 30,
    requireApproval: false,
    allowNegotiation: true,
    // Step 4: Hotel Scope
    hotelSources: ['poi'],
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    console.log('Project created:', formData);
    onOpenChange(false);
    setCurrentStep(1);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.projectName.trim().length > 0;
      case 2:
        return !!formData.template;
      case 3:
        return true;
      case 4:
        return formData.hotelSources.length > 0;
      default:
        return true;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col p-0">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b shrink-0">
          <DialogTitle className="text-xl">新建签约项目</DialogTitle>
        </DialogHeader>

        {/* Stepper */}
        <div className="flex items-center justify-between px-6 py-4 bg-muted/30 border-b shrink-0">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                  currentStep === step.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : currentStep > step.id
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                )}>
                  {currentStep > step.id ? <Check className="w-4 h-4" /> : step.id}
                </div>
                <div className="hidden sm:block">
                  <p className={cn(
                    "text-sm font-medium leading-none",
                    currentStep === step.id ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{step.subtitle}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={cn(
                  "w-12 h-0.5 mx-4",
                  currentStep > step.id ? "bg-primary/40" : "bg-muted"
                )} />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {currentStep === 1 && (
            <WizardStep1 formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 2 && (
            <WizardStep2 formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 3 && (
            <WizardStep3 formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 4 && (
            <WizardStep4 formData={formData} updateFormData={updateFormData} />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t bg-muted/20 shrink-0">
          <Button 
            variant="outline" 
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            上一步
          </Button>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              取消
            </Button>
            {currentStep < 4 ? (
              <Button 
                onClick={handleNext} 
                disabled={!canProceed()}
                className="gap-1"
              >
                下一步
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="gap-2 bg-primary hover:bg-primary/90">
                <Rocket className="w-4 h-4" />
                确认并启动项目
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
