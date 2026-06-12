import React from 'react';
import { Helmet } from 'react-helmet';
import { Target, Users, Award, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const AboutPage = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-driven',
      description: 'We are committed to making exam preparation accessible and stress-free for every student in India'
    },
    {
      icon: Users,
      title: 'Student-focused',
      description: 'Every feature we build is designed with student needs and feedback at the center'
    },
    {
      icon: Award,
      title: 'Quality first',
      description: 'We maintain the highest standards in content accuracy and tool reliability'
    },
    {
      icon: Heart,
      title: 'Community support',
      description: 'We believe in supporting each other and growing together as a community'
    }
  ];
  
  return (
    <>
      <Helmet>
        <title>{`About Us - ExamEase India`}</title>
        <meta name="description" content="Learn about ExamEase India's mission to help students ace competitive exams with professional tools and comprehensive study materials." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          <section className="py-20 bg-gradient-to-b from-accent to-background">
            <div className="container-custom">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                  About ExamEase India
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Empowering students to achieve their dreams through innovative tools and comprehensive study materials
                </p>
              </div>
            </div>
          </section>
          
          <section className="py-20">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Our mission</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    ExamEase India was founded with a simple yet powerful mission: to remove technical barriers that prevent talented students from pursuing their dreams of clearing competitive exams.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We noticed that many students faced application rejections due to incorrect photo sizes and formats. This technical hurdle, combined with the need for quality current affairs material, inspired us to create a comprehensive platform that addresses both challenges.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Today, we serve over 12,847 students across India, helping them prepare for UPSC, BPSC, SSC, Railway, Bihar Police, and other competitive exams.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-12 text-center">
                  <div className="space-y-8">
                    <div>
                      <p className="text-4xl font-bold text-primary mb-2">12,847+</p>
                      <p className="text-muted-foreground">Students served</p>
                    </div>
                    <div>
                      <p className="text-4xl font-bold text-secondary mb-2">47,293+</p>
                      <p className="text-muted-foreground">Images processed</p>
                    </div>
                    <div>
                      <p className="text-4xl font-bold text-primary mb-2">5</p>
                      <p className="text-muted-foreground">Exams supported</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mb-20">
                <h2 className="text-3xl font-bold mb-12 text-center">Our values</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {values.map((value, index) => (
                    <Card key={index} className="text-center">
                      <CardContent className="pt-6">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <value.icon className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="font-semibold mb-2">{value.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-6">Our commitment</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  We are committed to continuously improving our platform based on student feedback and evolving exam requirements. Our team works tirelessly to ensure that every tool is accurate, reliable, and easy to use.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether you're preparing for UPSC, BPSC, SSC, Railway, or Bihar Police exams, ExamEase India is here to support your journey every step of the way.
                </p>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;