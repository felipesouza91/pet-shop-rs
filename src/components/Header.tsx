import React from "react";
import Logo from "./Logo";

// import { Container } from './styles';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-background/95 backdrop-blur supports-backdrop-filter:bg-background">
      <Logo />
    </header>
  );
};

export default Header;
