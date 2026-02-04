
"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X, User } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { simpleChat } from "@/app/actions";
import Link from 'next/link';
import React from 'react';

type Message = {
  role: 'user' | 'model';
  content: string;
};

// This helper function parses a single line for links and bold text
const parseInlineFormatting = (line: string) => {
    // Regex to find markdown links [text](url) or bold text **text**
    const regex = /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(line)) !== null) {
        const [fullMatch, link, linkText, linkUrl, bold, boldText] = match;
        const index = match.index;

        // Add the text before the match
        if (index > lastIndex) {
            parts.push(line.substring(lastIndex, index));
        }

        if (link) {
            parts.push(
                <Link key={index} href={linkUrl} className="text-primary underline hover:text-accent" target="_blank" rel="noopener noreferrer">
                    {linkText}
                </Link>
            );
        } else if (bold) {
            parts.push(<strong key={index}>{boldText}</strong>);
        }

        lastIndex = index + fullMatch.length;
    }

    // Add any remaining text after the last match
    if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
    }

    return <>{parts.map((part, i) => <React.Fragment key={i}>{part}</React.Fragment>)}</>;
};


const renderMessageContent = (content: string) => {
    const lines = content.split('\n');
    const elements = [];
    let listItems: React.ReactNode[] = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.trim().startsWith('•')) {
            const bulletContent = line.replace('•', '').trim();
            listItems.push(
                <li key={i} className="flex">
                    <span className="mr-2 text-primary">•</span>
                    <span>{parseInlineFormatting(bulletContent)}</span>
                </li>
            );
        } else {
            // If we have accumulated list items, render them
            if (listItems.length > 0) {
                elements.push(<ul key={`ul-${i - 1}`} className="list-none pl-2 my-2 space-y-1">{listItems}</ul>);
                listItems = []; // Reset for the next potential list
            }
            // Render the current non-list line as a paragraph
            if (line.trim() !== '') {
                elements.push(<p key={i} className="mb-2">{parseInlineFormatting(line)}</p>);
            }
        }
    }

    // If the message ends with a list
    if (listItems.length > 0) {
        elements.push(<ul key="ul-end" className="list-none pl-2 my-2 space-y-1">{listItems}</ul>);
    }
    
    // If no elements were created (e.g., empty string), return null
    if (elements.length === 0) {
        return null;
    }

    return <>{elements}</>;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I'm aLphie, the aLphabet virtual assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleChat = () => setIsOpen(!isOpen);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      // Using the new simplified server action
      const botResponse = await simpleChat(currentInput);
      const modelMessage: Message = { role: 'model', content: botResponse };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Chatbot error:", error);
      const errorMessage: Message = { role: 'model', content: "I'm sorry, something went wrong. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const chatbotIconUrl = "https://firebasestorage.googleapis.com/v0/b/alphabet-website/o/Bot.png?alt=media&token=11f1f94b-ef71-4082-88b6-e5733e87805d";
  const chatbotVideoUrl = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Chatbot-Gif%2FUntitled%20design.mp4?alt=media&token=d0260cde-57f9-4dd7-b493-db0477d3c4f1";

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <motion.div
          whileHover={{ scale: 1.1, rotate: [0, 5, -5, 5, 0], transition: { duration: 0.3 } }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Button
            size="lg"
            className="rounded-full w-24 h-24 shadow-2xl bg-transparent hover:bg-transparent p-0 overflow-hidden"
            onClick={toggleChat}
            aria-label="Toggle Chat"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                 <motion.div key="close" initial={{scale:0, rotate: -90}} animate={{scale:1, rotate:0}} exit={{scale:0, rotate:90}}>
                    <X className="h-8 w-8 text-primary-foreground bg-primary p-2 rounded-full" />
                 </motion.div>
              ) : (
                 <motion.div key="open" initial={{scale:0, rotate: 90}} animate={{scale:1, rotate:0}} exit={{scale:0, rotate:-90}} className="w-full h-full">
                    <video
                        src={chatbotVideoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                    />
                 </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="fixed bottom-28 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm md:w-[380px]"
          >
            <Card className="h-[70vh] max-h-[600px] w-full flex flex-col shadow-2xl">
              <CardHeader className="flex-row items-center gap-4">
                 <Image src={chatbotIconUrl} alt="aLphie" width={56} height={56} className="rounded-full" />
                 <div>
                    <CardTitle className="text-xl font-headline">aLphie</CardTitle>
                    <CardDescription className="flex items-center gap-1.5 text-muted-foreground">
                      <span className="h-2 w-2 rounded-full bg-green-500"></span>
                      Online
                    </CardDescription>
                 </div>
              </CardHeader>
              <CardContent className="flex-grow overflow-hidden p-0">
                <ScrollArea className="h-full p-6" ref={scrollAreaRef}>
                  <div className="flex flex-col gap-4">
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={cn(
                          "flex items-start gap-3",
                          message.role === 'user' ? 'justify-end' : 'justify-start'
                        )}
                      >
                        {message.role === 'model' && (
                          <Image src={chatbotIconUrl} alt="aLphie" width={36} height={36} className="rounded-full" />
                        )}
                        <div
                          className={cn(
                            "max-w-[80%] rounded-2xl px-4 py-2 text-sm",
                            message.role === 'user'
                              ? "bg-primary text-primary-foreground rounded-br-none"
                              : "bg-muted text-foreground rounded-bl-none"
                          )}
                        >
                          {renderMessageContent(message.content)}
                        </div>
                         {message.role === 'user' && (
                          <div className="bg-muted p-2 rounded-full">
                            <User className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                    ))}
                     <div ref={messagesEndRef} />
                    {isLoading && (
                       <div className="flex items-start gap-3 justify-start">
                         <Image src={chatbotIconUrl} alt="aLphie" width={36} height={36} className="rounded-full" />
                         <div className="bg-muted text-foreground rounded-2xl rounded-bl-none px-4 py-2 text-sm flex items-center gap-2">
                            <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="h-2 w-2 bg-primary rounded-full animate-bounce"></span>
                         </div>
                       </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter className="flex flex-col items-stretch">
                <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about our programs..."
                    disabled={isLoading}
                    className="flex-grow"
                  />
                  <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
                 <p className="text-xs text-muted-foreground text-center mt-2">
                    This bot is developed by aLphabet - IT Dept.
                 </p>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
