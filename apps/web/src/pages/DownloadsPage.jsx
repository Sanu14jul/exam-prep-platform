import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Download, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { format } from 'date-fns';

const DownloadsPage = () => {
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  
  useEffect(() => {
    const fetchDownloads = async () => {
      try {
        const records = await pb.collection('downloads').getFullList({
          filter: `userId = "${currentUser.id}"`,
          expand: 'magazineId',
          sort: '-created',
          $autoCancel: false
        });
        setDownloads(records);
      } catch (error) {
        toast.error('Failed to load download history');
      } finally {
        setLoading(false);
      }
    };
    
    if (currentUser) {
      fetchDownloads();
    }
  }, [currentUser]);
  
  const handleRedownload = (magazine) => {
    const pdfUrl = pb.files.getUrl(magazine, magazine.pdfFile);
    window.open(pdfUrl, '_blank');
    toast.success('Magazine download started');
  };
  
  return (
    <ProtectedRoute>
      <Helmet>
        <title>{`Downloads - ExamEase India`}</title>
        <meta name="description" content="View your magazine download history and re-download previous magazines." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12 bg-accent">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold mb-8">Download History</h1>
              
              {loading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              ) : downloads.length > 0 ? (
                <div className="space-y-4">
                  {downloads.map((download) => {
                    const magazine = download.expand?.magazineId;
                    if (!magazine) return null;
                    
                    return (
                      <Card key={download.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 flex-1">
                              <div className="w-16 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                {magazine.coverImage ? (
                                  <img
                                    src={pb.files.getUrl(magazine, magazine.coverImage)}
                                    alt={magazine.title}
                                    className="w-full h-full object-cover rounded-lg"
                                  />
                                ) : (
                                  <BookOpen className="w-8 h-8 text-muted-foreground" />
                                )}
                              </div>
                              
                              <div className="flex-1">
                                <h3 className="font-semibold mb-1">{magazine.title}</h3>
                                <p className="text-sm text-muted-foreground mb-1">{magazine.edition}</p>
                                <p className="text-xs text-muted-foreground">
                                  Downloaded on {format(new Date(download.created), 'MMM dd, yyyy')}
                                </p>
                              </div>
                            </div>
                            
                            <Button
                              onClick={() => handleRedownload(magazine)}
                              variant="outline"
                              className="gap-2"
                            >
                              <Download className="w-4 h-4" />
                              Re-download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-lg text-muted-foreground mb-2">No downloads yet</p>
                  <p className="text-sm text-muted-foreground mb-6">
                    Start downloading magazines to build your library
                  </p>
                  <Button asChild>
                    <a href="/magazines">Browse Magazines</a>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </ProtectedRoute>
  );
};

export default DownloadsPage;