const Footer = () => {
  return (
    <footer className="py-8 px-6 md:px-12 lg:px-20 border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2024 Santhosh S. All rights reserved.
          </p>
          
          <p className="text-muted-foreground text-sm">
            Built with <span className="text-neon">passion</span> for technology
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
