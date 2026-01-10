"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Github, Linkedin, Instagram, Twitter, Camera } from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export function Hero() {
  const [profileImage, setProfileImage] = useState("/hero.png");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load image from localStorage on mount
  useEffect(() => {
    const savedImage = localStorage.getItem("profile_photo");
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setProfileImage(base64String);
        localStorage.setItem("profile_photo", base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6 flex flex-col items-center text-center">
        {/* Profile Image with Glow */}
        <div className="relative mb-12 group">
          <div className="absolute inset-0 rounded-full bg-primary/40 blur-2xl animate-pulse-slow" />
          <div 
            onClick={handleImageClick}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-primary glow-cyan-strong overflow-hidden cursor-pointer group"
          >
            <Image
              src={profileImage}
              alt="Roshany"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              priority
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Camera className="text-primary mb-2" size={32} />
              <span className="text-white text-xs font-bold uppercase tracking-widest">Change Photo</span>
            </div>
          </div>
          
          {/* Hidden File Input */}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        {/* Name and Role */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          Hi, It's <span className="text-primary text-glow">Roshany</span>
        </h1>
        <p className="text-xl md:text-2xl font-semibold mb-6">
          I'm a <span className="text-primary">Full Stack Developer</span>
        </p>

        {/* Description */}
        <p className="max-w-2xl text-muted-foreground text-lg mb-10 leading-relaxed">
          Motivated undergraduate learner currently pursuing Full Stack Web Development, 
          focused on building practical technical skills and gaining real-world industry exposure.
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 mb-12">
          <Link href="#" className="p-3 rounded-full border border-primary/30 hover:bg-primary/10 hover:border-primary transition-all text-primary">
            <Linkedin size={20} />
          </Link>
          <Link href="#" className="p-3 rounded-full border border-primary/30 hover:bg-primary/10 hover:border-primary transition-all text-primary">
            <Github size={20} />
          </Link>
          <Link href="#" className="p-3 rounded-full border border-primary/30 hover:bg-primary/10 hover:border-primary transition-all text-primary">
            <Instagram size={20} />
          </Link>
          <Link href="#" className="p-3 rounded-full border border-primary/30 hover:bg-primary/10 hover:border-primary transition-all text-primary">
            <Twitter size={20} />
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-6">
          <Button asChild size="lg" className="rounded-full px-10 bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan">
            <Link href="#contact">Hire Me</Link>
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-10 border-primary text-primary hover:bg-primary/10 transition-all glow-border">
            <Link href="#contact">Contact</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
