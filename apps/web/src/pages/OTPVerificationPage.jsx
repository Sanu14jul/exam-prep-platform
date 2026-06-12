import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

const OTPVerificationPage = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { authWithOTP, otpId, requestOTP } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (code.length !== 8) {
      toast.error('Please enter the complete 8-digit code');
      return;
    }
    
    setLoading(true);
    
    try {
      await authWithOTP(otpId, code);
      toast.success('Verification successful');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Invalid code. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const handleResend = async () => {
    if (!email) {
      toast.error('Email not found. Please start over.');
      return;
    }
    
    try {
      await requestOTP(email);
      toast.success('New code sent to your email');
      setCode('');
    } catch (error) {
      toast.error('Failed to resend code. Please try again.');
    }
  };
  
  return (
    <>
      <Helmet>
        <title>{`OTP Verification - ExamEase India`}</title>
        <meta name="description" content="Verify your email with the OTP code sent to your inbox." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 flex items-center justify-center py-12 bg-accent">
          <div className="container-custom">
            <Card className="max-w-md mx-auto shadow-xl">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Verify your email</CardTitle>
                <CardDescription>
                  Enter the 8-digit code sent to {email}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="code">Verification Code</Label>
                    <Input
                      id="code"
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
                      required
                      maxLength={8}
                      className="mt-1 text-center text-2xl tracking-widest font-mono text-foreground"
                      placeholder="00000000"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      Code is valid for 5 minutes
                    </p>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={loading || code.length !== 8}
                  >
                    {loading ? 'Verifying...' : 'Verify'}
                  </Button>
                </form>
                
                <div className="text-center mt-6">
                  <p className="text-sm text-muted-foreground mb-2">
                    Didn't receive the code?
                  </p>
                  <Button 
                    variant="link" 
                    onClick={handleResend}
                    className="text-primary"
                  >
                    Resend code
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </>
  );
};

export default OTPVerificationPage;