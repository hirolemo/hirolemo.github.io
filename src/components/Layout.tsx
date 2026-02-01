import React from 'react';
import styled from 'styled-components';
import Terminal from '../components/Terminal';

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #1e1e1e;
`;

const TerminalSidebar = styled.div`
  width: 350px;
  border-right: 1px solid #00ff00;
  overflow-y: auto;
  
  @media (max-width: 1024px) {
    display: none;
  }
`;

const ContentArea = styled.div`
  flex: 1;
  overflow-y: auto;
  background-color: #1e1e1e;
`;

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <LayoutContainer>
      <TerminalSidebar>
        <Terminal />
      </TerminalSidebar>
      <ContentArea>
        {children}
      </ContentArea>
    </LayoutContainer>
  );
};

export default Layout;
