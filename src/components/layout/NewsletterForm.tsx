"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function NewsletterForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Newsletter logic would go here
    console.log("Subscribed!");
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm items-center space-x-2">
      <Input type="email" placeholder="Enter your email" required className="bg-background/50" />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}
