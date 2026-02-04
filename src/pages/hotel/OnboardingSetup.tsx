import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Building2, 
  CheckCircle2, 
  Clock, 
  FileText,
  Users,
  CreditCard,
  Settings,
  AlertCircle
} from 'lucide-react';

const setupSteps = [
  { id: 1, title: '主体认证', description: '营业执照/信用代码', status: 'completed' },
  { id: 2, title: '账号配置', description: '管理员/权限设置', status: 'completed' },
  { id: 3, title: '签署主体', description: '签约主体确认', status: 'current' },
  { id: 4, title: '结算配置', description: '收款/开票信息', status: 'pending' },
  { id: 5, title: '模板预设', description: '报价模板配置', status: 'pending' },
];

export default function OnboardingSetup() {
  const completedSteps = setupSteps.filter(s => s.status === 'completed').length;
  const progress = (completedSteps / setupSteps.length) * 100;

  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">入驻管理</h1>
            <p className="text-muted-foreground">完成入驻配置以参与企业项目</p>
          </div>

          {/* 入驻进度 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>入驻进度</CardTitle>
                  <CardDescription>完成以下配置即可参与企业RFP项目</CardDescription>
                </div>
                <Badge variant="outline" className="text-lg px-4 py-1">
                  {completedSteps}/{setupSteps.length} 已完成
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={progress} className="h-2 mb-6" />
              <div className="grid grid-cols-5 gap-4">
                {setupSteps.map((step, index) => (
                  <div key={step.id} className="relative">
                    {index < setupSteps.length - 1 && (
                      <div className={`absolute top-5 left-1/2 w-full h-0.5 ${
                        step.status === 'completed' ? 'bg-green-500' : 'bg-muted'
                      }`} />
                    )}
                    <div className="relative flex flex-col items-center text-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                        step.status === 'completed' ? 'bg-green-500 text-white' :
                        step.status === 'current' ? 'bg-primary text-white' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {step.status === 'completed' ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <span>{step.id}</span>
                        )}
                      </div>
                      <p className={`mt-2 text-sm font-medium ${
                        step.status === 'current' ? 'text-primary' : ''
                      }`}>{step.title}</p>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="signing" className="space-y-4">
            <TabsList>
              <TabsTrigger value="certification">主体认证</TabsTrigger>
              <TabsTrigger value="accounts">账号配置</TabsTrigger>
              <TabsTrigger value="signing">签署主体</TabsTrigger>
              <TabsTrigger value="settlement">结算配置</TabsTrigger>
              <TabsTrigger value="templates">模板预设</TabsTrigger>
            </TabsList>

            <TabsContent value="signing">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        签署主体配置
                        <Badge variant="outline" className="bg-orange-100 text-orange-700">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          待完成
                        </Badge>
                      </CardTitle>
                      <CardDescription>确认合同签署主体，此项为必填</CardDescription>
                    </div>
                    <Button>配置签署主体</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="p-8 border-2 border-dashed rounded-lg text-center">
                    <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-4">尚未配置签署主体</p>
                    <Button variant="outline">立即配置</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="certification">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    主体认证
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      已完成
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">企业名称</p>
                        <p className="font-medium">上海星辰酒店管理有限公司</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">统一社会信用代码</p>
                        <p className="font-medium">91310000MA1FL8XXXX</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">认证时间</p>
                        <p className="font-medium">2025-01-10</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">入驻版本号</p>
                        <p className="font-medium">V2025-0110-001</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="accounts">
              <Card>
                <CardHeader>
                  <CardTitle>账号与权限配置</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">配置管理员、报价员、审核员、签署人等角色...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settlement">
              <Card>
                <CardHeader>
                  <CardTitle>结算与开票配置</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">配置结算方式、收款账户、开票信息...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="templates">
              <Card>
                <CardHeader>
                  <CardTitle>报价模板预设</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">预设报价模板以便快速填写...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
