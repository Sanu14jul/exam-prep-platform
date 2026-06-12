import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { FileImage, BookOpen, Download, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { format } from 'date-fns';

const UserDashboard = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    filesProcessed: 0,
    magazinesDownloaded: 0
  });
  const [recentFiles, setRecentFiles] = useState([]);
  const [downloadedMagazines, setDownloadedMagazines] = useState([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const files = await pb.collection('uploadedFiles').getFullList({
          filter: `userId = "${currentUser.id}"`,
          sort: '-created',
          $autoCancel: false
        });
        
        const downloads = await pb.collection('downloads').getFullList({
          filter: `userId = "${currentUser.id}"`,
          expand: 'magazineId',
          sort: '-created',
          $autoCancel: false
        });
        
        setStats({
          filesProcessed: files.length,
          magazinesDownloaded: downloads.length
        });
        
        setRecentFiles(files.slice(0, 5));
        setDownloadedMagazines(downloads.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    if (currentUser) {
      fetchData();
    }
  }, [currentUser]);
  
  const isPremium = currentUser?.subscriptionStatus === 'premium';
  
  return (
    <ProtectedRoute>
      <Helmet>
        <title>{`Dashboard - ExamEase India`}</title>
        <meta name="description" content="Your ExamEase India dashboard with subscription status, processing history, and downloaded magazines." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12 bg-accent">
          <div className="container-custom">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back, {currentUser?.name}</h1>
              <p className="text-muted-foreground">Here's your exam preparation overview</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Subscription</p>
                      <p className="text-xl font-bold capitalize">{currentUser?.subscriptionStatus || 'Free'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <FileImage className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Files Processed</p>
                      <p className="text-xl font-bold">{stats.filesProcessed}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Magazines Downloaded</p>
                      <p className="text-xl font-bold">{stats.magazinesDownloaded}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Image Processing</CardTitle>
                  <CardDescription>Your last 5 processed files</CardDescription>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="space-y-3">
                      {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} className="h-16 w-full" />
                      ))}
                    </div>
                  ) : recentFiles.length > 0 ? (
                    <div className="space-y-3">
                      {recentFiles.map((file) => (
                        <div key={file.id} className="flex items-center justify-between p-3 rounded-lg bg-accent">
                          <div className="flex-1">
                            <p className="font-medium">{file.exam} - {file.documentType}</p>
                            <p className="text-sm text-muted-foreground">
                              {format(new Date(file.created), 'MMM dd, yyyy')}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium capitalize">{file.validationStatus}</p>
                            <p className="text-xs text-muted-foreground">
                              {(file.processedFileSize / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FileImage className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                      <p className="text-muted-foreground">No files processed yet</p>
                      <Button variant="link" asChild className="mt-2">
                        <Link to="/image-resizer">Process your first file</Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Downloaded Magazines</CardTitle>
                  <CardDescription>Your recent magazine downloads</CardDescription>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="space-y-3">
                      {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} className="h-16 w-full" />
                      ))}
                    </div>
                  ) : downloadedMagazines.length > 0 ? (
                    <div className="space-y-3">
                      {downloadedMagazines.map((download) => (
                        <div key={download.id} className="flex items-center justify-between p-3 rounded-lg bg-accent">
                          <div className="flex-1">
                            <p className="font-medium">{download.expand?.magazineId?.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {download.expand?.magazineId?.edition}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">
                              {format(new Date(download.created), 'MMM dd, yyyy')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                      <p className="text-muted-foreground">
                        {isPremium ? 'No magazines downloaded yet' : 'Subscribe to access magazines'}
                      </p>
                      <Button variant="link" asChild className="mt-2">
                        <Link to={isPremium ? '/magazines' : '/pricing'}>
                          {isPremium ? 'Browse magazines' : 'View pricing'}
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
                <CardContent className="pt-6">
                  <FileImage className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">Image Resizer</h3>
                  <p className="text-muted-foreground mb-4">
                    Resize photos, signatures, and documents for exam applications
                  </p>
                  <Button asChild>
                    <Link to="/image-resizer">Open Image Resizer</Link>
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-secondary/10 to-primary/10">
                <CardContent className="pt-6">
                  <BookOpen className="w-12 h-12 text-secondary mb-4" />
                  <h3 className="text-xl font-bold mb-2">Magazine Library</h3>
                  <p className="text-muted-foreground mb-4">
                    {isPremium 
                      ? 'Access your monthly current affairs magazines'
                      : 'Subscribe to access current affairs magazines'
                    }
                  </p>
                  <Button asChild variant={isPremium ? 'default' : 'outline'}>
                    <Link to={isPremium ? '/magazines' : '/pricing'}>
                      {isPremium ? 'Browse Magazines' : 'Subscribe Now'}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </ProtectedRoute>
  );
};

export default UserDashboard;