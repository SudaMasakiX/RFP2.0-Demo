import { AppLayout } from '@/components/layout/AppLayout';
import { RoleSwitcher } from '@/components/shared/RoleSwitcher';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Settings, 
  Users, 
  Shield, 
  Bell, 
  Database,
  FileText,
  Palette,
  Globe
} from 'lucide-react';

const settingsItems = [
  { icon: Users, title: '用户管理', description: '管理系统用户、角色与权限' },
  { icon: Shield, title: '安全设置', description: '密码策略、登录安全、2FA配置' },
  { icon: Bell, title: '通知设置', description: '配置邮件、短信、站内信通知规则' },
  { icon: Database, title: '数据管理', description: '数据备份、导出、清理策略' },
  { icon: FileText, title: '模板管理', description: '合同模板、通知模板、规则包配置' },
  { icon: Palette, title: '界面设置', description: '主题、语言、显示偏好' },
  { icon: Globe, title: '集成设置', description: 'API配置、第三方系统对接' },
  { icon: Settings, title: '系统参数', description: 'SLA配置、队列规则、优先级公式' },
];

export default function SystemSettings() {
  return (
    <>
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">系统设置</h1>
            <p className="text-muted-foreground">配置系统参数与偏好</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {settingsItems.map((item) => (
              <Card key={item.title} className="hover:border-primary/50 transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base">{item.title}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </AppLayout>
      <RoleSwitcher />
    </>
  );
}
