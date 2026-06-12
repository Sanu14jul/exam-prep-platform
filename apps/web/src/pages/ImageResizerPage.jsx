import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Upload, Download, CheckCircle, XCircle, FileImage, Info, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import apiServerClient from '@/lib/apiServerClient';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

const ImageResizerPage = () => {
  const [exam, setExam] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [examConfig, setExamConfig] = useState(null);
  const [configLoading, setConfigLoading] = useState(false);
  const [configError, setConfigError] = useState(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const { currentUser } = useAuth();
  
  const exams = ['UPSC', 'BPSC', 'SSC', 'Railway', 'Bihar Police'];
  const documentTypes = ['Photograph', 'Signature', 'PDF Document'];

  // Fetch configuration dynamically whenever the exam type changes
  useEffect(() => {
    const fetchExamConfig = async () => {
      if (!exam) {
        setExamConfig(null);
        setConfigError(null);
        return;
      }

      setConfigLoading(true);
      setConfigError(null);

      try {
        const records = await pb.collection('examConfigurations').getFullList({
          filter: `examName = "${exam}"`,
          $autoCancel: false
        });

        if (records.length > 0) {
          setExamConfig(records[0]);
        } else {
          setConfigError(`No configuration found for ${exam}.`);
          setExamConfig(null);
        }
      } catch (error) {
        console.error('Failed to fetch exam configuration:', error);
        setConfigError('Failed to load configuration. Please try again.');
        setExamConfig(null);
      } finally {
        setConfigLoading(false);
      }
    };

    fetchExamConfig();
  }, [exam]);

  // Derive specs based on fetched config and selected document type
  const getCurrentSpecs = () => {
  if (!documentType) return null;

  switch (documentType) {
    case 'Photograph':
      return {
        format: 'JPG, JPEG, PNG',
        minSize: 20,
        maxSize: 100,
        width: 350,
        height: 350,
        bg: 'White or Light Background'
      };

    case 'Signature':
      return {
        format: 'JPG, JPEG, PNG',
        minSize: 10,
        maxSize: 50,
        width: 320,
        height: 120,
        bg: 'Black ink on White Background'
      };

    case 'PDF Document':
      return {
        format: 'PDF',
        minSize: 50,
        maxSize: 5000,
        width: 'Any',
        height: 'Any',
        bg: 'N/A'
      };

    default:
      return null;
  }
};

  const currentSpecs = getCurrentSpecs();
  
  const processSelectedFile = (selectedFile) => {
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(null); // Clear preview for PDF
      }
    }
  };

  const handleFileChange = (e) => {
    processSelectedFile(e.target.files[0]);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    processSelectedFile(e.dataTransfer.files[0]);
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
  };
  
  const handleProcess = async () => {
    if (!exam || !documentType || !file) {
      toast.error('Please select exam type, document type, and upload a file');
      return;
    }

    if (configError || !currentSpecs) {
      toast.error('Cannot process image without valid exam specifications.');
      return;
    }
    
    setProcessing(true);
    
    console.log(`[DEBUG] --- BEFORE CONVERSION ---`);
    console.log(`[DEBUG] File Name: ${file.name}`);
    console.log(`[DEBUG] Original File Size (Bytes): ${file.size}`);
    console.log(`[DEBUG] Original File Size (KB): ${(file.size / 1024).toFixed(2)}`);
    console.log(`[DEBUG] Category Selected: ${documentType}`);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('exam', exam);
      formData.append('documentType', documentType);
      
      if (currentSpecs && currentSpecs.width !== 'Any') {
        formData.append('targetWidth', currentSpecs.width);
        formData.append('targetHeight', currentSpecs.height);
      }
      
      const response = await apiServerClient.fetch('/image-resize', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || data.message || 'Image processing failed. Please try another image.');
      }
      
      console.log(`[DEBUG] --- AFTER CONVERSION ---`);
      console.log(`[DEBUG] Original Size (KB): ${data.originalSize}`);
      console.log(`[DEBUG] Converted Size (KB): ${data.convertedSize}`);
      console.log(`[DEBUG] Original Dimensions: ${data.originalDimensions?.width}x${data.originalDimensions?.height}`);
      console.log(`[DEBUG] Converted Dimensions: ${data.convertedDimensions?.width}x${data.convertedDimensions?.height}`);
      console.log(`[DEBUG] Format: ${data.format}`);
      console.log(`[DEBUG] Quality: ${data.quality}`);
      console.log(`[DEBUG] Validation Status: ${data.validationStatus}`);

      if (!data.convertedSize || data.convertedSize < 0.1) {
        throw new Error('Image processing failed resulting in an empty file. Please try another image.');
      }

      setResult(data);
      
      if (currentUser) {
        await pb.collection('uploadedFiles').create({
          userId: currentUser.id,
          exam: exam,
          documentType: documentType,
          originalFileName: file.name,
          originalFileSize: file.size,
          originalWidth: data.originalDimensions?.width || 0,
          originalHeight: data.originalDimensions?.height || 0,
          processedFileSize: data.convertedSize,
          processedWidth: data.convertedDimensions?.width || 0,
          processedHeight: data.convertedDimensions?.height || 0,
          validationStatus: data.validationStatus
        }, { $autoCancel: false });
      }
      
      if (data.validationStatus === 'valid' || data.validationStatus === 'success') {
        toast.success('Your file is ready for exam application upload.');
      } else {
        toast.error('File does not meet exam specifications. Please try another file.');
      }
    } catch (error) {
      console.error('[DEBUG] Conversion Error:', error);
      toast.error(error.message || 'Image processing failed. Please try another image.');
    } finally {
      setProcessing(false);
    }
  };
  
  const handleDownload = () => {
    if (!result || !result.processedFile) return;
    
    const isPdf = result.format === 'PDF';
    const mimeType = isPdf ? 'application/pdf' : (result.format === 'PNG' ? 'image/png' : 'image/jpeg');
    const extension = isPdf ? 'pdf' : (result.format === 'PNG' ? 'png' : 'jpg');
    
    const link = document.createElement('a');
    link.href = `data:${mimeType};base64,${result.processedFile}`;
    link.download = `processed_${exam}_${documentType.replace(/\s+/g, '_')}_${Date.now()}.${extension}`;
    link.click();
    
    toast.success('File downloaded successfully');
  };
  
  return (
    <>
      <Helmet>
        <title>{`Image Resizer - ExamEase India`}</title>
        <meta name="description" content="Resize photos, signatures, and documents to meet exact exam specifications dynamically fetched from configurations." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="container-custom">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  Image Resizer Tool
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Format photos, signatures, and PDFs exactly to official specifications automatically adapted for your exam.
                </p>
              </div>
              
              <div className="grid lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2">
                  <Card className="shadow-lg border-none bg-card h-full">
                    <CardHeader>
                      <CardTitle>Upload and Process</CardTitle>
                      <CardDescription>Select exam board, document category, and upload your file.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="exam">Exam Board</Label>
                          <Select value={exam} onValueChange={setExam}>
                            <SelectTrigger id="exam" className="mt-1.5">
                              <SelectValue placeholder="Select exam" />
                            </SelectTrigger>
                            <SelectContent>
                              {exams.map((examName) => (
                                <SelectItem key={examName} value={examName}>
                                  {examName}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label htmlFor="documentType">Category</Label>
                          <Select value={documentType} onValueChange={setDocumentType}>
                            <SelectTrigger id="documentType" className="mt-1.5">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {documentTypes.map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div>
                        <Label>Upload File</Label>
                        <div
                          onDrop={handleDrop}
                          onDragOver={handleDragOver}
                          className="mt-1.5 border-2 border-dashed rounded-xl p-8 text-center hover:border-primary/50 transition-all duration-200 cursor-pointer bg-muted/40"
                          onClick={() => document.getElementById('fileInput').click()}
                        >
                          <input
                            id="fileInput"
                            type="file"
                            accept="image/*,.pdf"
                            onChange={handleFileChange}
                            className="hidden"
                          />
                          
                          {preview ? (
                            <div className="space-y-4">
                              <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-sm" />
                              <p className="text-sm font-medium text-foreground">{file.name}</p>
                              <p className="text-xs text-muted-foreground font-medium">Original Size: {(file.size / 1024).toFixed(2)} KB</p>
                            </div>
                          ) : file ? (
                            <div className="space-y-4">
                              <FileImage className="w-16 h-16 mx-auto text-muted-foreground/60" />
                              <p className="text-sm font-medium text-foreground">{file.name}</p>
                              <p className="text-xs text-muted-foreground font-medium">Original Size: {(file.size / 1024).toFixed(2)} KB</p>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <Upload className="w-16 h-16 mx-auto text-muted-foreground/60" />
                              <div>
                                <p className="font-medium text-foreground">Click to upload or drag and drop</p>
                                <p className="text-sm text-muted-foreground">Supports JPG, PNG, PDF</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <Button
                        onClick={handleProcess}
                        disabled={!exam || !documentType || !file || processing || !!configError || configLoading}
                        className="w-full shadow-sm"
                        size="lg"
                      >
                        {processing ? (
                          <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : 'Process File'}
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-1">
                  <Card className="shadow-md border-none bg-secondary/30 h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Info className="w-5 h-5 text-primary" />
                        Requirements
                      </CardTitle>
                      <CardDescription>
                        {exam && documentType ? `Guidelines for ${exam} ${documentType}` : 'Select an exam and category to view requirements'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {configLoading ? (
                        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground space-y-3">
                          <Loader2 className="w-8 h-8 animate-spin text-primary/60" />
                          <p className="text-sm font-medium">Fetching configuration...</p>
                        </div>
                      ) : configError ? (
                        <div className="p-4 bg-destructive/10 text-destructive rounded-lg flex gap-3">
                          <AlertCircle className="w-5 h-5 shrink-0" />
                          <p className="text-sm font-medium leading-tight">{configError}</p>
                        </div>
                      ) : currentSpecs ? (
                        <ul className="space-y-5">
                          <li className="flex flex-col gap-1">
                            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">Allowed Format</span>
                            <span className="font-semibold text-foreground">{currentSpecs.format}</span>
                          </li>
                          <li className="flex flex-col gap-1">
                            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">File Size Range</span>
                            <span className="font-semibold text-foreground">{currentSpecs.minSize} KB - {currentSpecs.maxSize} KB</span>
                          </li>
                          {currentSpecs.width !== 'Any' && (
                            <li className="flex flex-col gap-1">
                              <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">Dimensions</span>
                              <span className="font-semibold text-foreground">
                                {currentSpecs.width} × {currentSpecs.height} px
                              </span>
                            </li>
                          )}
                          {currentSpecs.bg !== 'N/A' && (
                            <li className="flex flex-col gap-1">
                              <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">Background</span>
                              <span className="font-semibold text-foreground">{currentSpecs.bg}</span>
                            </li>
                          )}
                        </ul>
                      ) : (
                        <div className="text-center py-12 text-muted-foreground">
                          <FileImage className="w-12 h-12 mx-auto mb-4 opacity-20" />
                          <p className="text-sm">Awaiting selections...</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              {result && (
                <Card className="shadow-xl border-t-4 border-t-primary border-b-0 border-x-0 bg-card rounded-xl">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl mb-1.5">Conversion Details</CardTitle>
                        <CardDescription>Review your processed file against the requirements</CardDescription>
                      </div>
                      <div className={`px-4 py-1.5 rounded-full flex items-center gap-2 text-sm font-bold ${result.validationStatus === 'valid' || result.validationStatus === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400' : 'bg-destructive/10 text-destructive'}`}>
                        {result.validationStatus === 'valid' || result.validationStatus === 'success' ? (
                          <><CheckCircle className="w-4 h-4" /> SUCCESS</>
                        ) : (
                          <><XCircle className="w-4 h-4" /> FAILED</>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {result.message && result.validationStatus !== 'valid' && result.validationStatus !== 'success' && (
                      <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-sm font-medium flex gap-3">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        {result.message}
                      </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg text-foreground flex items-center gap-2 border-b pb-2">
                          Original File
                        </h3>
                        <div className="bg-muted/40 rounded-xl p-5 space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-muted-foreground font-medium text-sm">File Size</span>
                            <span className="font-semibold text-foreground">{result.originalSize} KB</span>
                          </div>
                          {result.format !== 'PDF' && (
                            <div className="flex justify-between items-center">
                              <span className="text-muted-foreground font-medium text-sm">Dimensions</span>
                              <span className="font-semibold text-foreground">
                                {result.originalDimensions?.width ? `${result.originalDimensions.width} × ${result.originalDimensions.height} px` : 'N/A'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg text-foreground flex items-center gap-2 border-b pb-2">
                          Converted File
                        </h3>
                        <div className="bg-primary/5 rounded-xl p-5 space-y-3 border border-primary/10">
                          <div className="flex justify-between items-center">
                            <span className="text-muted-foreground font-medium text-sm">File Size</span>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground">{result.convertedSize} KB</span>
                              {currentSpecs && (
                                result.convertedSize >= currentSpecs.minSize && result.convertedSize <= currentSpecs.maxSize 
                                  ? <CheckCircle className="w-4 h-4 text-green-500" /> 
                                  : <XCircle className="w-4 h-4 text-destructive" />
                              )}
                            </div>
                          </div>
                          {result.format !== 'PDF' && (
                            <div className="flex justify-between items-center">
                              <span className="text-muted-foreground font-medium text-sm">Dimensions</span>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">
                                  {result.convertedDimensions?.width ? `${result.convertedDimensions.width} × ${result.convertedDimensions.height} px` : 'N/A'}
                                </span>
                                {currentSpecs && currentSpecs.width !== 'Any' && result.convertedDimensions && (
                                  result.convertedDimensions.width === currentSpecs.width && result.convertedDimensions.height === currentSpecs.height
                                    ? <CheckCircle className="w-4 h-4 text-green-500" /> 
                                    : <XCircle className="w-4 h-4 text-destructive" />
                                )}
                              </div>
                            </div>
                          )}
                          <div className="flex justify-between items-center">
                            <span className="text-muted-foreground font-medium text-sm">Export Format</span>
                            <span className="font-semibold text-foreground">{result.format}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {(result.validationStatus === 'valid' || result.validationStatus === 'success') && (
                      <div className="pt-4 mt-2">
                        <Button
                          onClick={handleDownload}
                          className="w-full gap-2 shadow-md"
                          size="lg"
                        >
                          <Download className="w-5 h-5" />
                          Download Exam-Ready File
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default ImageResizerPage;