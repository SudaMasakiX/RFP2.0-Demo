import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Zap, ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import type { RFPTask } from '@/types/bidding';
import { QuoteFormStepper } from './quote-form/QuoteFormStepper';
import { QuoteFormStep1 } from './quote-form/QuoteFormStep1';
import { QuoteFormStep2 } from './quote-form/QuoteFormStep2';
import { QuoteFormStep3 } from './quote-form/QuoteFormStep3';
import type { QuoteFormData } from './quote-form/types';
import { MOCK_TEMPLATES } from './quote-form/types';

const STEPS = [
  { id: 1, title: '基础与承诺', description: '联系人与服务条款' },
  { id: 2, title: '日期与规则', description: '不适用日期与旺季' },
  { id: 3, title: '房型报价', description: '价格与政策配置' },
];

const defaultFormData: QuoteFormData = {
  contactName: '',
  contactPhone: '',
  contactEmail: '',
  servicePromises: [],
  invoiceType: 'regular',
  taxRate: '',
  earliestCheckIn: '14:00',
  latestCheckOut: '12:00',
  payment: {
    payeeName: '',
    bankName: '',
    bankAccount: '',
    settlementMethod: 'monthly',
    paymentMethods: ['onsite-corporate'],
  },
  blackoutDates: [],
  seasons: [],
  roomTypes: [],
};

interface RFPQuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: RFPTask | null;
}

export function RFPQuoteModal({ open, onOpenChange, task }: RFPQuoteModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [isHighlighted, setIsHighlighted] = useState(false);

  const form = useForm<QuoteFormData>({
    defaultValues: defaultFormData,
  });

  const roomTypes = form.watch('roomTypes') || [];

  // Calculate estimated total price
  const estimatedPrice = roomTypes.reduce((total, room) => {
    const price = parseFloat(room.basePrice) || 0;
    return total + price;
  }, 0);

  // Template auto-fill effect
  useEffect(() => {
    if (selectedTemplate) {
      const template = MOCK_TEMPLATES.find((t) => t.id === selectedTemplate);
      if (template?.data) {
        form.reset({
          ...defaultFormData,
          ...template.data,
        });

        // Highlight effect
        setIsHighlighted(true);
        setTimeout(() => setIsHighlighted(false), 1500);

        toast({
          title: `已加载 [${template.tier}] 模版数据`,
          description: '表单已自动填充，您可以根据需要修改',
        });
      }
    }
  }, [selectedTemplate, form]);

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      setCurrentStep(1);
      setSelectedTemplate('');
      form.reset(defaultFormData);
    }
  }, [open, form]);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const data = form.getValues();
    console.log('Quote submitted:', data);
    toast({
      title: '报价提交成功',
      description: '您的报价已成功提交，请等待客户反馈',
    });
    onOpenChange(false);
  };

  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col p-0 gap-0">
        {/* Fixed Header */}
        <div className="flex-shrink-0 border-b bg-background">
          <DialogHeader className="p-6 pb-4">
            <DialogTitle className="flex items-center gap-2">
              智能报价表单
              <Badge variant="outline" className="text-xs font-normal">
                {task.projectName}
              </Badge>
            </DialogTitle>
          </DialogHeader>

          {/* Template Selector - Most prominent */}
          <div className="px-6 pb-4">
            <div className="p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">快速引用报价模版</span>
              </div>
              <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="选择预设档位（如：Tier 1 集团大客户档）..." />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_TEMPLATES.map((template) => (
                    <SelectItem key={template.id} value={template.id}>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {template.tier}
                        </Badge>
                        {template.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Stepper */}
          <div className="px-6 pb-4">
            <QuoteFormStepper steps={STEPS} currentStep={currentStep} />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {currentStep === 1 && (
            <QuoteFormStep1 form={form} highlighted={isHighlighted} />
          )}
          {currentStep === 2 && (
            <QuoteFormStep2 form={form} highlighted={isHighlighted} />
          )}
          {currentStep === 3 && (
            <QuoteFormStep3 form={form} highlighted={isHighlighted} />
          )}
        </div>

        {/* Fixed Footer */}
        <div className="flex-shrink-0 border-t bg-background p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <span className="text-muted-foreground">当前总价预估：</span>
              <span className="text-lg font-semibold text-primary">
                ¥{estimatedPrice || '--'}
              </span>
              <span className="text-xs text-muted-foreground ml-1">/间夜</span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrev}
                disabled={currentStep === 1}
                className="gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                上一步
              </Button>

              {currentStep < 3 ? (
                <Button type="button" onClick={handleNext} className="gap-1">
                  下一步
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button type="button" onClick={handleSubmit} className="gap-1">
                  <Send className="w-4 h-4" />
                  提交报价
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
