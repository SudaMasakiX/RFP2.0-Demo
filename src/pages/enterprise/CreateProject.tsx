import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check, ChevronRight, ChevronLeft, Rocket, X } from 'lucide-react';
import { WizardStep1 } from '@/components/enterprise/wizard/WizardStep1';
import { WizardStep2 } from '@/components/enterprise/wizard/WizardStep2';
import { WizardStep3 } from '@/components/enterprise/wizard/WizardStep3';
import { WizardStep4 } from '@/components/enterprise/wizard/WizardStep4';

const steps = [
  { id: 1, title: '项目基础信息', subtitle: '立项起点' },
  { id: 2, title: '报价模板选择', subtitle: 'RFP问卷定义' },
  { id: 3, title: '规则与评标要点', subtitle: '企业决策层' },
  { id: 4, title: '酒店范围与创建', subtitle: '完成立项' },
];

export default function CreateProject() {
  const navigate = useNavigate();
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
    navigate('/enterprise/projects');
  };

  const handleCancel = () => {
    navigate('/enterprise/projects');
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.projectName.trim().length > 0;
      case 2:
        return !!formData.template;
      case 3:
        // At least one redline selected is optional, weights just need to be set
        return true;
      case 4:
        return formData.hotelSources.length > 0;
      default:
        return true;
    }
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">新建签约项目</h1>
            <p className="text-muted-foreground">3分钟完成立项，后续所有规则、模板、报价都将绑定在这个项目下</p>
          </div>
          <Button variant="ghost" size="icon" onClick={handleCancel}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between p-6 bg-muted/30 rounded-lg border">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                  currentStep === step.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : currentStep > step.id
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
                )}>
                  {currentStep > step.id ? <Check className="w-4 h-4" /> : step.id}
                </div>
                <div>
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
                  "w-16 h-0.5 mx-6",
                  currentStep > step.id ? "bg-primary/40" : "bg-muted"
                )} />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <Card className="min-h-[500px]">
          <CardContent className="pt-6">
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
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="flex items-center justify-between py-4 border-t">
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
            <Button variant="ghost" onClick={handleCancel}>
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
              <Button 
                onClick={handleSubmit} 
                disabled={!canProceed()}
                className="gap-2 bg-primary hover:bg-primary/90"
              >
                <Rocket className="w-4 h-4" />
                创建项目
              </Button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
