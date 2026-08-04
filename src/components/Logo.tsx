import { Dog } from "lucide-react";
import Link from "next/link";
import React from "react";

// import { Container } from './styles';

const Logo: React.FC = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-4 bg-[#2e2c30] w-fit p-3 rounded-br-lg"
    >
      <div className="w-8 h-8 bg-background-brand rounded flex items-center justify-center">
        <Dog />
      </div>
      <span className="text-label-large-size font-bold text-content-brand">
        MUNDO PET
      </span>
    </Link>
  );
};

export default Logo;
