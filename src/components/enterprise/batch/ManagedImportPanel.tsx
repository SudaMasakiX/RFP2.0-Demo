import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Upload, 
  FileSpreadsheet, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  RefreshCw,
  Download,
  Eye,
  Zap,
  Brain,
  Sparkles,
  FileText,
  FileImage,
  File
} from 'lucide-react';
import { ManagedImportFile, CleaningResult, ManagedHotel } from '@/types/batch';
import { cn } from '@/lib/utils';

interface ManagedImportPanelProps {
  importFile?: ManagedImportFile;
  cleaningResults: CleaningResult[];
  hotels: ManagedHotel[];
  onUpload: () => void;
  onReimport: () => void;
  onToggleQuickTrack: (id: string, isQuick: boolean) => void;
}

const FILE_FORMATS = [
  { icon: FileSpreadsheet, label: 'Excel', ext: '.xlsx / .xls', color: 'text-emerald-600' },
  { icon: FileText, label: 'PDF', ext: '.pdf', color: 'text-red-500' },
  { icon: File, label: 'Word', ext: '.docx / .doc', color: 'text-blue-600' },
  { icon: FileImage, label: '图片', ext: '.jpg / .png', color: 'text-purple-500' },
];

const AI_STAGES = [
  { progress: 10, label: '识别文件类型与编码格式...' },
  { progress: 25, label: 'AI 解析文档结构与表格区域...' },
  { progress: 40, label: '智能提取酒店、房型、价格字段...' },
  { progress: 55, label: '匹配系统标准字段映射...' },
  { progress: 70, label: '校验数据完整性与一致性...' },
  { progress: 85, label: '生成清洗报告与冲突标记...' },
  { progress: 100, label: 'AI 分析完成' },
];

export function ManagedImportPanel({ 
  importFile,
  cleaningResults,
  hotels,
  onUpload,
  onReimport,
  onToggleQuickTrack
}: ManagedImportPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'failed' | 'hotels'>('overview');
  const [analyzing, setAnalyzing] = useState(false);
  const [aiProgress, setAiProgress] = useState(0);
  const [aiStage, setAiStage] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [currentFileIdx, setCurrentFileIdx] = useState(0);
  const [totalFiles, setTotalFiles] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const failedResults = cleaningResults.filter(r => r.status === 'failed');
  const successResults = cleaningResults.filter(r => r.status === 'success');
  const quickCount = hotels.filter(h => h.isQuickManagedCandidate).length;

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileNames = Array.from(files).map(f => f.name);
    setUploadedFiles(fileNames);
    setTotalFiles(fileNames.length);
    setAnalyzing(true);

    for (let i = 0; i < fileNames.length; i++) {
      setCurrentFileIdx(i + 1);
      setAiProgress(0);
      setAiStage(AI_STAGES[0].label);

      for (const stage of AI_STAGES) {
        await new Promise(r => setTimeout(r, (300 + Math.random() * 300) / Math.sqrt(fileNames.length)));
        setAiProgress(stage.progress);
        setAiStage(stage.label);
      }
      await new Promise(r => setTimeout(r, 300));
    }

    await new Promise(r => setTimeout(r, 400));
    setAnalyzing(false);
    onUpload();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        multiple
        accept=".xlsx,.xls,.pdf,.doc,.docx,.jpg,.jpeg,.png,.csv"
        onChange={handleFileSelect}
      />

      {/* AI Analyzing Overlay */}
      {analyzing && (
        <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-background overflow-hidden">
          <CardContent className="pt-6">
            <div className="text-center py-6 space-y-5">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
                <div className="relative w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center">
                  <Brain className="w-10 h-10 text-primary animate-pulse" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  AI 智能解析中
                  {totalFiles > 1 && (
                    <Badge variant="secondary" className="text-xs">
                      {currentFileIdx}/{totalFiles} 份文件
                    </Badge>
                  )}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  正在分析: {uploadedFiles[currentFileIdx - 1] || ''}
                </p>
                {totalFiles > 1 && (
                  <div className="flex flex-wrap justify-center gap-1.5 max-w-sm mx-auto">
                    {uploadedFiles.map((name, i) => (
                      <Badge 
                        key={i} 
                        variant={i < currentFileIdx ? 'default' : i === currentFileIdx - 1 ? 'default' : 'outline'}
                        className={cn('text-xs', i < currentFileIdx - 1 && 'opacity-60')}
                      >
                        {i < currentFileIdx - 1 ? <CheckCircle2 className="w-3 h-3 mr-1" /> : null}
                        {name.length > 15 ? name.slice(0, 12) + '...' : name}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <Progress value={aiProgress} className="h-2.5" />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-primary font-medium">{aiStage}</span>
                  <span className="text-muted-foreground font-mono">{aiProgress}%</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground pt-2">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" /> 格式自适应
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" /> OCR 图片识别
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" /> 智能字段映射
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Section */}
      {!importFile && !analyzing && (
        <Card className="border-dashed">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                <Brain className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-1">AI 智能导入上架数据</h3>
              <p className="text-sm text-muted-foreground mb-5">
                支持多种文件格式，AI 自动识别并提取酒店、房型、价格、条款等关键信息
              </p>
              
              {/* Format chips */}
              <div className="flex items-center justify-center gap-3 mb-6">
                {FILE_FORMATS.map(f => (
                  <div key={f.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted text-xs font-medium">
                    <f.icon className={cn('w-3.5 h-3.5', f.color)} />
                    <span>{f.label}</span>
                    <span className="text-muted-foreground">{f.ext}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2">
                <Button onClick={() => fileInputRef.current?.click()} className="gap-2">
                  <Sparkles className="w-4 h-4" />
                  选择文件 · AI 解析
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  下载模板
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                AI 支持自动识别 Lanyon、Cvent、HRS 等主流系统导出格式
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {importFile && !analyzing && (
        <>
          {/* Import File Info */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4" />
                  导入文件
                  <Badge variant="secondary" className="gap-1 text-xs">
                    <Brain className="w-3 h-3" /> AI 解析
                  </Badge>
                </CardTitle>
                <Badge variant="outline">版本 {importFile.version}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">{importFile.fileName}</p>
                  <p className="text-xs text-muted-foreground">
                    上传于 {importFile.uploadedAt} · 共 {importFile.totalRows} 条数据
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                  <RefreshCw className="w-4 h-4 mr-1" />
                  重新导入
                </Button>
              </div>

              {/* Cleaning Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>数据清洗进度</span>
                  <span className="font-medium">
                    {successResults.length}/{cleaningResults.length} 成功
                  </span>
                </div>
                <Progress 
                  value={cleaningResults.length > 0 ? (successResults.length / cleaningResults.length) * 100 : 0} 
                  className="h-2" 
                />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div 
                  className={cn(
                    'p-3 rounded-lg border cursor-pointer transition-colors',
                    activeTab === 'overview' && 'border-primary bg-primary/5'
                  )}
                  onClick={() => setActiveTab('overview')}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-2xl font-bold text-emerald-600">
                      {importFile.successCount}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">清洗成功</p>
                </div>
                <div 
                  className={cn(
                    'p-3 rounded-lg border cursor-pointer transition-colors',
                    activeTab === 'failed' && 'border-primary bg-primary/5'
                  )}
                  onClick={() => setActiveTab('failed')}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <XCircle className="w-4 h-4 text-red-500" />
                    <span className="text-2xl font-bold text-red-600">
                      {importFile.failedCount}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">清洗失败</p>
                </div>
                <div className="p-3 rounded-lg border">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span className="text-2xl font-bold text-amber-600">
                      {importFile.conflictCount}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">数据冲突</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Failed Items */}
          {activeTab === 'failed' && failedResults.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">清洗失败项</CardTitle>
                  <Button variant="outline" size="sm">导出失败清单</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead>酒店名称</TableHead>
                        <TableHead>失败类型</TableHead>
                        <TableHead>字段差异</TableHead>
                        <TableHead className="w-20"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {failedResults.map((result) => (
                        <TableRow key={result.id}>
                          <TableCell className="font-medium">{result.hotelName}</TableCell>
                          <TableCell>
                            <Badge variant="destructive" className="text-xs">{result.failureType}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {result.fieldDiff?.slice(0, 2).map((diff, idx) => (
                                <div key={idx} className="text-xs">
                                  <span className="text-muted-foreground">{diff.field}:</span>
                                  <span className="text-red-600 line-through ml-1">{diff.original}</span>
                                  <span className="text-emerald-600 ml-1">→ {diff.expected}</span>
                                </div>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-700">请修正失败项后重新导入，系统将生成新版本号</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Hotels List */}
          {(activeTab === 'hotels' || activeTab === 'overview') && (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">上架酒店清单</CardTitle>
                  <Badge variant="secondary" className="gap-1">
                    <Zap className="w-3 h-3 text-amber-500" />
                    {quickCount} 家符合快速上架
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead>酒店信息</TableHead>
                        <TableHead>房型数</TableHead>
                        <TableHead>价格区间</TableHead>
                        <TableHead>签署主体</TableHead>
                        <TableHead>线下合同</TableHead>
                        <TableHead>上架通道</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {hotels.slice(0, 5).map((hotel) => (
                        <TableRow key={hotel.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{hotel.hotelName}</p>
                              <p className="text-xs text-muted-foreground">
                                {hotel.hotelGroup && `${hotel.hotelGroup} · `}{hotel.city}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>{hotel.roomTypes} 种</TableCell>
                          <TableCell>{hotel.priceRange}</TableCell>
                          <TableCell>
                            {hotel.signingEntityConfirmed ? (
                              <span className="text-sm">{hotel.signingEntity}</span>
                            ) : (
                              <Badge variant="outline" className="text-amber-600 border-amber-200">待确认</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            {hotel.hasOfflineContract ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-muted-foreground" />
                            )}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant={hotel.isQuickManagedCandidate ? 'default' : 'outline'}
                              size="sm"
                              className="gap-1 h-7"
                              onClick={() => onToggleQuickTrack(hotel.id, !hotel.isQuickManagedCandidate)}
                            >
                              {hotel.isQuickManagedCandidate ? (
                                <><Zap className="w-3 h-3" />快速上架</>
                              ) : (
                                <>标准上架</>
                              )}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}