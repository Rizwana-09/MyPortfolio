import { Linkedin, Github, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const { toast } = useToast();

  const openLinkedIn = () => {
    toast({
      title: "LinkedIn profile",
      description: "LinkedIn profile will be added soon!",
      variant: "destructive"
    });
  };

  const openGitHub = () => {
    toast({
      title: "GitHub profile",
      description: "GitHub profile will be added soon!",
      variant: "destructive"
    });
  };

  const openEmail = () => {
    window.location.href = `mailto:${portfolioData.email}`;
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">{portfolioData.name}</h3>
          <p className="text-gray-400 mb-6">{portfolioData.title}</p>
          <div className="flex justify-center space-x-6 mb-8">
            <button
              onClick={openLinkedIn}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin className="h-6 w-6" />
            </button>
            <button
              onClick={openGitHub}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github className="h-6 w-6" />
            </button>
            <button
              onClick={openEmail}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Mail className="h-6 w-6" />
            </button>
          </div>
          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-400 text-sm">
              &copy; 2024 {portfolioData.name}. All rights reserved. Built with passion and dedication.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
