import NewsletterForm from "../layout/NewsletterForm";

export default function NewsletterSection() {
  return (
    <div className="bg-secondary">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center">
        <div className="lg:w-0 lg:flex-1">
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-foreground sm:text-4xl">
            Stay in the Glow
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-6 text-muted-foreground">
            Sign up for our newsletter to get the latest on new arrivals, exclusive promotions, and skincare secrets.
          </p>
        </div>
        <div className="mt-8 lg:mt-0 lg:ml-8">
          <NewsletterForm />
          <p className="mt-3 text-sm text-muted-foreground">
            We care about the protection of your data. Read our{' '}
            <a href="#" className="font-medium underline hover:text-primary">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
