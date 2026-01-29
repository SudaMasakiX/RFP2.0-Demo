import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Zap, ArrowLeft, Send, Building2, MapPin } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { QuoteFormStep1 } from '@/components/bidding/quote-form/QuoteFormStep1';
import { QuoteFormStep2 } from '@/components/bidding/quote-form/QuoteFormStep2';
import { QuoteFormStep3 } from '@/components/bidding/quote-form/QuoteFormStep3';
import type { QuoteFormData } from '@/components/bidding/quote-form/types';
import { MOCK_TEMPLATES } from '@/components/bidding/quote-form/types';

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
    paymentMethod: 'onsite-corporate',
  },
  blackoutDates: [],
  seasons: [],
  roomTypes: [],
};

// Mock task data - in real app would fetch from API based on taskId
const MOCK_TASK = {
  id: '1',
  enterpriseName: '华为技术有限公司',
  projectName: '华为2026新签项目',
  distance: '1.2km',
  potentialNights: 1200,
  deadline: '2026-02-05',
  daysLeft: 7,
};

export default function RFPQuotePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get('taskId');
  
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

  const handleSubmit = () => {
    const data = form.getValues();
    console.log('Quote submitted:', data);
    toast({
      title: '报价提交成功',
      description: '您的报价已成功提交，请等待客户反馈',
    });
    navigate('/bidding');
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => navigate('/bidding')}
              className="shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">智能报价表单</h1>
                <Badge variant="outline" className="text-xs font-normal">
                  {MOCK_TASK.projectName}
                </Badge>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {MOCK_TASK.enterpriseName}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {MOCK_TASK.distance}
                </span>
                <span>预估间夜: {MOCK_TASK.potentialNights}</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-sm text-muted-foreground">当前总价预估：</span>
              <span className="text-xl font-semibold text-primary ml-1">
                ¥{estimatedPrice || '--'}
              </span>
              <span className="text-xs text-muted-foreground ml-1">/间夜</span>
            </div>
            <Button onClick={handleSubmit} className="gap-1.5">
              <Send className="w-4 h-4" />
              提交报价
            </Button>
          </div>
        </div>

        {/* Template Selector - Most prominent */}
        <div className="p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">快速引用报价模版</span>
          </div>
          <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
            <SelectTrigger className="bg-background max-w-md">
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

        {/* All Form Sections in Single View */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Section 1: Basics & Promises */}
          <div className="section-card space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
                1
              </div>
              <div>
                <h2 className="text-sm font-semibold">基础与承诺</h2>
                <p className="text-xs text-muted-foreground">联系人与服务条款</p>
              </div>
            </div>
            <QuoteFormStep1 form={form} highlighted={isHighlighted} />
          </div>

          {/* Section 2: Dates & Rules */}
          <div className="section-card space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
                2
              </div>
              <div>
                <h2 className="text-sm font-semibold">日期与规则</h2>
                <p className="text-xs text-muted-foreground">不适用日期与旺季</p>
              </div>
            </div>
            <QuoteFormStep2 form={form} highlighted={isHighlighted} />
          </div>

          {/* Section 3: Room Pricing */}
          <div className="section-card space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
                3
              </div>
              <div>
                <h2 className="text-sm font-semibold">房型报价</h2>
                <p className="text-xs text-muted-foreground">价格与政策配置</p>
              </div>
            </div>
            <QuoteFormStep3 form={form} highlighted={isHighlighted} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
