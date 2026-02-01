import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';

const TerminalContainer = styled.div`
  background-color: #1e1e1e;
  color: #00ff00;
  font-family: 'Courier New', Courier, monospace;
  min-height: 100vh;
  padding: 20px;
  font-size: 16px;
`;

const TerminalHeader = styled.div`
  margin-bottom: 20px;
  border-bottom: 1px solid #00ff00;
  padding-bottom: 10px;
`;

const PromptLine = styled.div`
  display: flex;
  margin-bottom: 5px;
`;

const Prompt = styled.span`
  color: #00ff00;
  margin-right: 10px;
`;

const Input = styled.input`
  background: transparent;
  border: none;
  color: #00ff00;
  font-family: 'Courier New', Courier, monospace;
  font-size: 16px;
  outline: none;
  flex: 1;
  caret-color: #00ff00;
`;

const Output = styled.div`
  margin-bottom: 10px;
  white-space: pre-wrap;
  
  a {
    color: #4493f8;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const commands: { [key: string]: { description: string; action: string } } = {
  help: {
    description: 'Show available commands',
    action: 'help'
  },
  about: {
    description: 'Learn about Mohamed',
    action: 'about'
  },
  experience: {
    description: 'View work experience',
    action: 'experience'
  },
  projects: {
    description: 'View projects and extracurriculars',
    action: 'projects'
  },
  skills: {
    description: 'View technical skills',
    action: 'skills'
  },
  education: {
    description: 'View education',
    action: 'education'
  },
  contact: {
    description: 'Get contact information',
    action: 'contact'
  },
  clear: {
    description: 'Clear terminal',
    action: 'clear'
  }
};

interface TerminalLine {
  type: 'command' | 'output';
  content: string;
}

const Terminal: React.FC = () => {
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const welcomeMessage = `
Welcome to Mohamed Hirole's Terminal Portfolio!

Type 'help' to see available commands.
Type a command and press Enter to navigate.

➜ ~ 
    `;
    setHistory([{ type: 'output', content: welcomeMessage }]);
    inputRef.current?.focus();
  }, []);

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    setHistory(prev => [...prev, { type: 'command', content: `➜ ~ ${cmd}` }]);

    if (trimmedCmd === 'clear') {
      setHistory([]);
      return;
    }

    if (trimmedCmd === 'help') {
      const helpText = `
Available commands:

${Object.entries(commands)
  .map(([cmd, info]) => `  ${cmd.padEnd(15)} - ${info.description}`)
  .join('\n')}
      `;
      setHistory(prev => [...prev, { type: 'output', content: helpText }]);
      return;
    }

    if (commands[trimmedCmd]) {
      const route = `/${trimmedCmd === 'about' ? '' : trimmedCmd}`;
      navigate(route);
    } else if (trimmedCmd === '') {
      // Do nothing for empty command
    } else {
      setHistory(prev => [
        ...prev,
        { type: 'output', content: `Command not found: ${cmd}\nType 'help' for available commands.` }
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentInput.trim()) {
      executeCommand(currentInput);
      setCurrentInput('');
    }
  };

  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  return (
    <TerminalContainer onClick={handleContainerClick}>
      <TerminalHeader>
        <div>Mohamed Hirole | Software Engineer</div>
      </TerminalHeader>
      
      {history.map((line, index) => (
        <Output key={index}>
          {line.content}
        </Output>
      ))}

      <form onSubmit={handleSubmit}>
        <PromptLine>
          <Prompt>➜ ~</Prompt>
          <Input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            autoFocus
          />
        </PromptLine>
      </form>
    </TerminalContainer>
  );
};

export default Terminal;
