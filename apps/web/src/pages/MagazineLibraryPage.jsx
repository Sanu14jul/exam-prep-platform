import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { BookOpen, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

const MagazineLibraryPage = () => {
  const [magazines, setMagazines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { currentUser } = useAuth();
  
  const isPremium = currentUser?.subscriptionStatus === 'premium';
  
  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const records = await pb.collection('magazines').getFullList({
          sort: '-year,-month',
          $autoCancel: false
        });
        setMagazines(records);
      } catch (error) {
        toast.error('Failed to load magazines');
      } finally {
        setLoading(false);
      }
    };
    
    fetchMagazines();
  }, []);
  
  const handleDownload = async (magazine) => {
    if (!isPremium) {
      toast.error('Premium subscription required to download magazines');
      return;
    }
    
    try {
      const pdfUrl = pb.files.getUrl(magazine, magazine.pdfFile);
      
      await pb.collection('downloads').create({
        userId: currentUser.id,
        magazineId: magazine.id
      }, { $autoCancel: false });
      
      window.open(pdfUrl, '_blank');
      toast.success('Magazine download started');
    } catch (error) {
      toast.error('Failed to download magazine');
    }
  };
  
  const filteredMagazines = magazines.filter(magazine =>
    magazine.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    magazine.edition.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <>
      <Helmet>
        <title>{`Magazine Library - ExamEase India`}</title>
        <meta name="description" content="Access comprehensive current affairs magazines for competitive exam preparation." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="container-custom">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Magazine Library</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Comprehensive current affairs coverage for competitive exams
              </p>
              
              <div className="max-w-md">
                <Input
                  type="search"
                  placeholder="Search magazines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="text-foreground"
                />
              </div>
            </div>
            
            {!isPremium && (
              <Card className="mb-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Subscribe to access all magazines</h3>
                      <p className="text-muted-foreground">Get unlimited access to current affairs magazines for just ₹99/month</p>
                    </div>
                    <Button asChild>
                      <Link to="/pricing">Subscribe Now</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <Skeleton className="h-48 w-full mb-4" />
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardHeader>
                  </Card>
                ))}
              </div>
            ) : filteredMagazines.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMagazines.map((magazine) => (
                  <Card key={magazine.id} className="overflow-hidden hover:shadow-lg transition-all duration-200">
                    <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                      {magazine.coverImage ? (
                        <img
                          src={pb.files.getUrl(magazine, magazine.coverImage)}
                          alt={magazine.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <BookOpen className="w-24 h-24 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{magazine.title}</CardTitle>
                      <CardDescription>{magazine.edition}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {magazine.description && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {magazine.description}
                        </p>
                      )}
                      
                      {isPremium ? (
                        <Button
                          onClick={() => handleDownload(magazine)}
                          className="w-full gap-2"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Price:</span>
                            <span className="font-bold text-lg">₹{magazine.price || 99}</span>
                          </div>
                          <Button variant="outline" className="w-full" asChild>
                            <Link to="/pricing">Subscribe to Access</Link>
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg text-muted-foreground">No magazines found</p>
              </div>
            )}
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default MagazineLibraryPage;