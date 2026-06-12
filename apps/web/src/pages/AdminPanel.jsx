import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Users, BookOpen, DollarSign, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import pb from '@/lib/pocketbaseClient';
import { toast } from 'sonner';

const AdminPanel = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeSubscriptions: 0,
    totalRevenue: 0,
    recentSignups: 0
  });
  const [users, setUsers] = useState([]);
  const [magazines, setMagazines] = useState([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const allUsers = await pb.collection('users').getFullList({ $autoCancel: false });
        const subscriptions = await pb.collection('subscriptions').getFullList({
          filter: 'status = "active"',
          $autoCancel: false
        });
        const payments = await pb.collection('payments').getFullList({
          filter: 'status = "completed"',
          $autoCancel: false
        });
        const allMagazines = await pb.collection('magazines').getFullList({ $autoCancel: false });
        
        const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recentSignups = allUsers.filter(user => new Date(user.created) > thirtyDaysAgo).length;
        
        setStats({
          totalUsers: allUsers.length,
          activeSubscriptions: subscriptions.length,
          totalRevenue: totalRevenue,
          recentSignups: recentSignups
        });
        
        setUsers(allUsers);
        setMagazines(allMagazines);
      } catch (error) {
        toast.error('Failed to load admin data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  return (
    <ProtectedRoute adminOnly>
      <Helmet>
        <title>{`Admin Panel - ExamEase India`}</title>
        <meta name="description" content="ExamEase India admin dashboard for managing users, subscriptions, and magazines." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12 bg-accent">
          <div className="container-custom">
            <h1 className="text-3xl md:text-4xl font-bold mb-8">Admin Panel</h1>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Users</p>
                      <p className="text-2xl font-bold">{loading ? '...' : stats.totalUsers}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Active Subscriptions</p>
                      <p className="text-2xl font-bold">{loading ? '...' : stats.activeSubscriptions}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Revenue</p>
                      <p className="text-2xl font-bold">₹{loading ? '...' : stats.totalRevenue.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Recent Signups (30d)</p>
                      <p className="text-2xl font-bold">{loading ? '...' : stats.recentSignups}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Tabs defaultValue="users" className="space-y-6">
              <TabsList>
                <TabsTrigger value="users">User Management</TabsTrigger>
                <TabsTrigger value="magazines">Magazine Management</TabsTrigger>
                <TabsTrigger value="payments">Payments & Subscriptions</TabsTrigger>
              </TabsList>
              
              <TabsContent value="users">
                <Card>
                  <CardHeader>
                    <CardTitle>All Users</CardTitle>
                    <CardDescription>Manage user accounts and subscriptions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <div className="space-y-3">
                        {[...Array(5)].map((_, i) => (
                          <Skeleton key={i} className="h-16 w-full" />
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {users.slice(0, 10).map((user) => (
                          <div key={user.id} className="flex items-center justify-between p-4 rounded-lg bg-accent">
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <p className="text-sm text-muted-foreground">{user.email}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium capitalize">{user.subscriptionStatus || 'Free'}</p>
                              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="magazines">
                <Card>
                  <CardHeader>
                    <CardTitle>Magazine Library</CardTitle>
                    <CardDescription>Manage published magazines</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <div className="space-y-3">
                        {[...Array(3)].map((_, i) => (
                          <Skeleton key={i} className="h-20 w-full" />
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {magazines.map((magazine) => (
                          <div key={magazine.id} className="flex items-center justify-between p-4 rounded-lg bg-accent">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded flex items-center justify-center">
                                <BookOpen className="w-6 h-6 text-muted-foreground" />
                              </div>
                              <div>
                                <p className="font-medium">{magazine.title}</p>
                                <p className="text-sm text-muted-foreground">{magazine.edition}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">₹{magazine.price || 99}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="payments">
                <Card>
                  <CardHeader>
                    <CardTitle>Payments & Subscriptions</CardTitle>
                    <CardDescription>View payment records and subscription details</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Payment management interface coming soon</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
        
        <Footer />
      </div>
    </ProtectedRoute>
  );
};

export default AdminPanel;