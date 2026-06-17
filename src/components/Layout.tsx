import React from 'react';
import Navigation from './Navigation';
import { Container } from 'react-bootstrap';
import { Toaster } from 'react-hot-toast';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navigation />
      <Container>
        {children}
      </Container>
      <Toaster position="top-right" />
    </>
  );
};

export default Layout;
