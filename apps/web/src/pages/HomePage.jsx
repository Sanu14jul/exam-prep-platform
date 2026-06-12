import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, FileImage, BookOpen, Zap, Shield, Users, TrendingUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const HomePage = () => {
  const { t } = useLanguage();
  
  const benefits = [
    {
      icon: Zap,
      title: 'Lightning fast processing',
      description: 'Resize your images in seconds with our optimized processing engine'
    },
    {
      icon: Shield,
      title: 'Exam-specific validation',
      description: 'Automatic validation against official exam specifications for UPSC, BPSC, SSC, and more'
    },
    {
      icon: BookOpen,
      title: 'Comprehensive study material',
      description: 'Monthly current affairs magazines covering all major topics for competitive exams'
    },
    {
      icon: Users,
      title: 'Trusted by thousands',
      description: 'Join over 12,847 students who have successfully used our platform'
    }
  ];
  
  const exams = [
    { name: 'UPSC', color: 'bg-blue-500' },
    { name: 'BPSC', color: 'bg-green-500' },
    { name: 'SSC', color: 'bg-orange-500' },
    { name: 'Railway', color: 'bg-purple-500' },
    { name: 'Bihar Police', color: 'bg-red-500' }
  ];
  
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'UPSC Aspirant',
      content: 'ExamEase saved me hours of frustration. The image resizer is incredibly accurate and the magazines are comprehensive.',
      rating: 5
    },
    {
      name: 'Rajesh Kumar',
      role: 'SSC Candidate',
      content: 'The best tool for exam preparation. No more rejection due to incorrect photo sizes. Highly recommended!',
      rating: 5
    },
    {
      name: 'Anjali Verma',
      role: 'BPSC Aspirant',
      content: 'The current affairs magazines are well-researched and cover all important topics. Worth every rupee.',
      rating: 5
    }
  ];
  
  const faqs = [
    {
      question: 'Which exams are supported?',
      answer: 'We support UPSC, BPSC, SSC, Railway, Bihar Police, and many other competitive exams. Each exam has specific image requirements that our tool automatically handles.'
    },
    {
      question: 'Is the image resizer really free?',
      answer: 'Yes! The image resizer is completely free to use. You can resize unlimited photos, signatures, and documents without any subscription.'
    },
    {
      question: 'What is included in the premium subscription?',
      answer: 'Premium subscribers get access to our monthly current affairs magazines, which include comprehensive coverage of national and international events, economy, science & technology, and more.'
    },
    {
      question: 'How often are magazines published?',
      answer: 'We publish a new current affairs magazine every month, covering all major events and topics relevant to competitive exams.'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. You will continue to have access until the end of your billing period.'
    }
  ];
  
  return (
    <>
      <Helmet>
        <title>{`ExamEase India - Ace Your Competitive Exams`}</title>
        <meta name="description" content="Professional image resizing for exam applications and comprehensive current affairs magazines for UPSC, BPSC, SSC, Railway, and Bihar Police exams." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1590431533633-9a64bed60fe9" 
                alt="Students studying for competitive exams"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
            </div>
            
            <div className="container-custom relative z-10 py-20">
              <div className="max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                    {t('heroTitle')}
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                    {t('heroSubtitle')}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" asChild className="gap-2">
                      <Link to="/signup">
                        {t('getStarted')}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                      <Link to="/features">{t('learnMore')}</Link>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
              <ChevronDown className="w-6 h-6 text-muted-foreground" />
            </div>
          </section>
          
          <section className="py-20 bg-accent">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Exam utility features</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Everything you need to prepare for competitive exams
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 h-full flex items-center justify-center">
                    <FileImage className="w-32 h-32 text-primary" />
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-2xl font-semibold mb-4">{t('imageResizer')}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {t('imageResizerDesc')}. Our tool automatically validates your images against official specifications and provides instant feedback.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Supports photos, signatures, thumb impressions, and PDF documents</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Automatic validation against exam specifications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Instant download of processed files</span>
                    </li>
                  </ul>
                  <Button asChild>
                    <Link to="/image-resizer">Try image resizer</Link>
                  </Button>
                </motion.div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="order-2 md:order-1"
                >
                  <h3 className="text-2xl font-semibold mb-4">{t('magazineSubscription')}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {t('magazineDesc')}. Stay updated with the latest current affairs, economy, science & technology, and more.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Monthly comprehensive coverage of current affairs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Exam-focused content for UPSC, BPSC, SSC, and more</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Download and read offline anytime</span>
                    </li>
                  </ul>
                  <Button asChild>
                    <Link to="/magazines">Browse magazines</Link>
                  </Button>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="order-1 md:order-2"
                >
                  <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl p-8 h-full flex items-center justify-center">
                    <BookOpen className="w-32 h-32 text-secondary" />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
          
          <section className="py-20">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Why choose us</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Trusted by thousands of exam aspirants across India
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                          <benefit.icon className="w-6 h-6 text-primary" />
                        </div>
                        <CardTitle className="text-lg">{benefit.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
          
          <section className="py-20 bg-muted">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Supported exams</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  We support all major competitive exams in India
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {exams.map((exam, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="text-center hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                      <CardContent className="pt-6">
                        <div className={`w-16 h-16 ${exam.color} rounded-xl mx-auto mb-4 flex items-center justify-center`}>
                          <span className="text-white font-bold text-xl">{exam.name.charAt(0)}</span>
                        </div>
                        <p className="font-semibold">{exam.name}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
          
          <section className="py-20">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Current affairs magazine subscription</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Stay ahead with comprehensive monthly coverage
                </p>
              </div>
              
              <div className="max-w-2xl mx-auto">
                <Card className="shadow-xl">
                  <CardHeader className="text-center pb-8">
                    <div className="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
                      Premium subscription
                    </div>
                    <CardTitle className="text-4xl font-bold mb-2">₹99</CardTitle>
                    <CardDescription className="text-lg">{t('perMonth')}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>Monthly current affairs magazine (PDF format)</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>Comprehensive coverage of national and international events</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>Economy, science & technology, environment updates</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>Access to all previous editions</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>Free image resizer tool included</span>
                      </li>
                    </ul>
                    <Button className="w-full mt-6" size="lg" asChild>
                      <Link to="/pricing">{t('subscribe')}</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
          
          <section className="py-20 bg-accent">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">What students say</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Join thousands of successful exam aspirants
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full">
                      <CardContent className="pt-6">
                        <div className="flex gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <svg key={i} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          ))}
                        </div>
                        <p className="text-muted-foreground leading-relaxed mb-4">{testimonial.content}</p>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
          
          <section className="py-20">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently asked questions</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Everything you need to know about ExamEase India
                </p>
              </div>
              
              <div className="max-w-3xl mx-auto">
                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                      <AccordionTrigger className="text-left font-semibold hover:no-underline">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>
          
          <section className="py-20 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
            <div className="container-custom text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to ace your exams?</h2>
                <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                  Join thousands of successful students who trust ExamEase India for their exam preparation
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary" asChild>
                    <Link to="/signup">{t('getStarted')}</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" asChild>
                    <Link to="/contact">Contact us</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default HomePage;