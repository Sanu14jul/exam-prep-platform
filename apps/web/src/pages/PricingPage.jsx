import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const PricingPage = () => {
  const { t } = useLanguage();
  
  const plans = [
    {
      name: t('free'),
      price: '₹0',
      period: '',
      description: 'Perfect for occasional use',
      features: [
        { text: 'Image resizer tool', included: true },
        { text: 'All exam types supported', included: true },
        { text: 'Unlimited resizing', included: true },
        { text: 'Instant validation', included: true },
        { text: 'Current affairs magazines', included: false },
        { text: 'Download history', included: false }
      ],
      cta: 'Get started',
      ctaLink: '/signup',
      highlighted: false
    },
    {
      name: t('premium'),
      price: '₹99',
      period: t('perMonth'),
      description: 'Complete exam preparation package',
      features: [
        { text: 'Image resizer tool', included: true },
        { text: 'All exam types supported', included: true },
        { text: 'Unlimited resizing', included: true },
        { text: 'Instant validation', included: true },
        { text: 'Monthly current affairs magazines', included: true },
        { text: 'Access to all previous editions', included: true },
        { text: 'Download history', included: true },
        { text: 'Priority support', included: true }
      ],
      cta: t('subscribe'),
      ctaLink: '/signup',
      highlighted: true
    }
  ];
  
  return (
    <>
      <Helmet>
        <title>{`Pricing - ExamEase India`}</title>
        <meta name="description" content="Choose the perfect plan for your exam preparation. Free image resizer or Premium subscription with current affairs magazines at ₹99/month." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section className="py-20 bg-gradient-to-b from-accent to-background">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Simple, transparent pricing
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Choose the plan that fits your exam preparation needs
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {plans.map((plan, index) => (
                  <Card 
                    key={index} 
                    className={`relative ${plan.highlighted ? 'shadow-2xl ring-2 ring-primary scale-105' : 'shadow-lg'}`}
                  >
                    {plan.highlighted && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                          Recommended
                        </div>
                      </div>
                    )}
                    
                    <CardHeader className="text-center pb-8">
                      <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                      <CardDescription className="text-base mb-4">{plan.description}</CardDescription>
                      <div className="mb-2">
                        <span className="text-4xl font-bold">{plan.price}</span>
                        {plan.period && <span className="text-muted-foreground ml-1">{plan.period}</span>}
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <ul className="space-y-3">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3">
                            {feature.included ? (
                              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            ) : (
                              <X className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                            )}
                            <span className={feature.included ? '' : 'text-muted-foreground'}>
                              {feature.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                      
                      <Button 
                        className="w-full" 
                        size="lg"
                        variant={plan.highlighted ? 'default' : 'outline'}
                        asChild
                      >
                        <Link to={plan.ctaLink}>{plan.cta}</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="text-center mt-12">
                <p className="text-muted-foreground mb-4">
                  All plans include access to our image resizer tool
                </p>
                <p className="text-sm text-muted-foreground">
                  Cancel your subscription anytime. No questions asked.
                </p>
              </div>
            </div>
          </section>
          
          <section className="py-20">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Frequently asked questions</h2>
                
                <div className="text-left space-y-6 mt-12">
                  <div>
                    <h3 className="font-semibold mb-2">Can I upgrade or downgrade my plan?</h3>
                    <p className="text-muted-foreground">Yes, you can upgrade to Premium or cancel your subscription at any time from your dashboard.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
                    <p className="text-muted-foreground">We accept all major credit cards, debit cards, UPI, and net banking.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Is there a refund policy?</h3>
                    <p className="text-muted-foreground">Yes, we offer a 7-day money-back guarantee if you're not satisfied with the Premium subscription.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">How do I access the magazines?</h3>
                    <p className="text-muted-foreground">Once you subscribe to Premium, you can access and download all magazines from your dashboard.</p>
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

export default PricingPage;