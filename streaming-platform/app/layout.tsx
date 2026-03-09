import React from 'react';  
import './globals.css';  
import DualLayerHeader from '../components/navigation/DualLayerHeader';
import PageWrapper from '../components/layout/PageWrapper';
import FloatingCarbonIndicator from '../components/carbon/FloatingCarbonIndicator';
import Footer from '../components/layout/Footer';
  
export default function RootLayout({ children }: { children: React.ReactNode }) {  
  return (  
    <html lang="en">  
      <body className="bg-dark-base text-white antialiased">  
        <DualLayerHeader />  
        <PageWrapper>{children}</PageWrapper>  
        <Footer />
        <FloatingCarbonIndicator />  
      </body>  
    </html>  
  );  
}