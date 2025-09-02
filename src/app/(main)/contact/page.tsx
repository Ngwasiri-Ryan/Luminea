import ContactForm from "@/components/ContactForm";
import { Mail, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
            <h1 className="mt-1 text-4xl font-headline font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
                Get in Touch
            </h1>
            <p className="max-w-xl mt-5 mx-auto text-xl text-muted-foreground">
                We're here to help and answer any question you might have. We look forward to hearing from you.
            </p>
        </div>
        <div className="mt-16 grid md:grid-cols-2 gap-16 items-start">
             <div className="bg-secondary rounded-2xl p-8 lg:p-12">
                <h2 className="text-2xl font-bold font-headline text-foreground">Contact Us Directly</h2>
                <p className="mt-3 text-muted-foreground">Prefer to reach out via email or phone? Here's how you can connect with us.</p>
                <div className="mt-8 space-y-6">
                    <div>
                        <h3 className="font-semibold text-foreground">General Inquiries</h3>
                        <a href="mailto:hello@luminae.com" className="flex items-center gap-2 text-primary hover:underline mt-1">
                            <Mail size={16} />
                            hello@luminae.com
                        </a>
                    </div>
                     <div>
                        <h3 className="font-semibold text-foreground">Press & Partnerships</h3>
                        <a href="mailto:press@luminae.com" className="flex items-center gap-2 text-primary hover:underline mt-1">
                            <Mail size={16} />
                            press@luminae.com
                        </a>
                    </div>
                     <div>
                        <h3 className="font-semibold text-foreground">Customer Support</h3>
                        <a href="tel:1-800-555-0123" className="flex items-center gap-2 text-primary hover:underline mt-1">
                            <Phone size={16} />
                            1-800-555-0123
                        </a>
                        <p className="text-sm text-muted-foreground mt-1">Mon-Fri, 9am - 5pm EST</p>
                    </div>
                </div>
            </div>
            <div className="p-8 lg:p-12 rounded-2xl border">
                 <h2 className="text-2xl font-bold font-headline text-foreground mb-6">Send Us a Message</h2>
                <ContactForm />
            </div>
        </div>
      </div>
    </div>
  );
}
