import React from 'react';
import { Helmet } from 'react-helmet';
import { FileImage, BookOpen, CheckCircle, Zap, Shield, Download } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const FeaturesPage = () => {
  const imageResizerFeatures = [
    'Supports UPSC, BPSC, SSC, Railway, Bihar Police exams',
    'Automatic validation against official specifications',
    'Resize photos, signatures, thumb impressions, and PDF documents',
    'Instant processing and download',
    'No file size limits',
    'Completely free to use'
  ];
  
  const magazineFeatures = [
    'Monthly comprehensive current affairs coverage',
    'National and international events',
    'Economy, science & technology updates',
    'Environment and ecology coverage',
    'Download and read offline',
    'Access to all previous editions'
  ];
  
  return (
    <>
      <Helmet>
        <title>{`Features - ExamEase India`}</title>
        <meta name="description" content="Explore ExamEase India's powerful features: professional image resizing for exam applications and comprehensive current affairs magazines." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section className="py-20 bg-gradient-to-b from-accent to-background">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Powerful features for exam success
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Everything you need to prepare for competitive exams, all in one place
                </p>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <Card className="shadow-xl">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <FileImage className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">Image Resizer Tool</CardTitle>
                    <CardDescription className="text-base">
                      Professional image processing for exam applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      Our advanced image resizer tool ensures your photos, signatures, and documents meet exact exam specifications. No more application rejections due to incorrect file sizes or dimensions.
                    </p>
                    
                    <div>
                      <h3 className="font-semibold mb-3">Key features:</h3>
                      <ul className="space-y-2">
                        {imageResizerFeatures.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 pt-4">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-2">
                          <Zap className="w-6 h-6 text-blue-500" />
                        </div>
                        <p className="text-xs font-medium">Instant Processing</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center mx-auto mb-2">
                          <Shield className="w-6 h-6 text-green-500" />
                        </div>
                        <p className="text-xs font-medium">Validated Output</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-2">
                          <Download className="w-6 h-6 text-purple-500" />
                        </div>
                        <p className="text-xs font-medium">Easy Download</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="shadow-xl">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4">
                      <BookOpen className="w-8 h-8 text-secondary" />
                    </div>
                    <CardTitle className="text-2xl">Current Affairs Magazines</CardTitle>
                    <CardDescription className="text-base">
                      Comprehensive monthly coverage for exam preparation
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      Stay updated with our expertly curated current affairs magazines. Each edition covers all major events, policies, and developments relevant to competitive exams.
                    </p>
                    
                    <div>
                      <h3 className="font-semibold mb-3">What's included:</h3>
                      <ul className="space-y-2">
                        {magazineFeatures.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-secondary/10 rounded-xl p-4">
                      <p className="text-sm font-medium mb-2">Premium subscription</p>
                      <p className="text-2xl font-bold text-secondary mb-1">₹99/month</p>
                      <p className="text-xs text-muted-foreground">Includes image resizer + monthly magazines</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
          
          <section className="py-20">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">How it works</h2>
                <p className="text-lg text-muted-foreground mb-12">
                  Simple, fast, and reliable
                </p>
                
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      1
                    </div>
                    <h3 className="font-semibold mb-2">Select exam type</h3>
                    <p className="text-sm text-muted-foreground">Choose your exam from UPSC, BPSC, SSC, Railway, or Bihar Police</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      2
                    </div>
                    <h3 className="font-semibold mb-2">Upload your file</h3>
                    <p className="text-sm text-muted-foreground">Drag and drop or click to upload your photo, signature, or document</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                      3
                    </div>
                    <h3 className="font-semibold mb-2">Download result</h3>
                    <p className="text-sm text-muted-foreground">Get your validated, exam-ready file instantly</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default FeaturesPage;