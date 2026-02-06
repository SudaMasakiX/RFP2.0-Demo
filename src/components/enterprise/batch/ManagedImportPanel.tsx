import { useState } from 'react';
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
  Zap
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

export function ManagedImportPanel({ 
  importFile,
  cleaningResults,
  hotels,
  onUpload,
  onReimport,
  onToggleQuickTrack
}: ManagedImportPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'failed' | 'hotels'>('overview');

  const failedResults = cleaningResults.filter(r => r.status === 'failed');
  const conflictResults = cleaningResults.filter(r => r.status === 'conflict');
  const successResults = cleaningResults.filter(r => r.status === 'success');

  const quickCount = hotels.filter(h => h.isQuickManagedCandidate).length;

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      {!importFile ? (
        <Card className="border-dashed">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Upload className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-medium mb-2">导入需上架数据</h3>
              <p className="text-sm text-muted-foreground mb-4">
                支持 Excel 格式，需包含：酒店标识、房型、价格、条款、适用范围、签署主体
              </p>
              <div className="flex items-center justify-center gap-2">
                <Button onClick={onUpload}>
                  <Upload className="w-4 h-4 mr-2" />
                  选择文件上传
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  下载模板
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Import File Info */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4" />
                  导入文件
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
                <Button variant="outline" size="sm" onClick={onReimport}>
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
                  value={(successResults.length / cleaningResults.length) * 100} 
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
                <div 
                  className={cn(
                    'p-3 rounded-lg border cursor-pointer transition-colors'
                  )}
                >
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
                  <Button variant="outline" size="sm">
                    导出失败清单
                  </Button>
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
                            <Badge variant="destructive" className="text-xs">
                              {result.failureType}
                            </Badge>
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
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-700">
                    请修正失败项后重新导入，系统将生成新版本号
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Hotels List with Quick Track */}
          {activeTab === 'hotels' || activeTab === 'overview' && (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">上架酒店清单</CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="gap-1">
                      <Zap className="w-3 h-3 text-amber-500" />
                      {quickCount} 家符合快速上架
                    </Badge>
                  </div>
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
                              <Badge variant="outline" className="text-amber-600 border-amber-200">
                                待确认
                              </Badge>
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
                                <>
                                  <Zap className="w-3 h-3" />
                                  快速上架
                                </>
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
