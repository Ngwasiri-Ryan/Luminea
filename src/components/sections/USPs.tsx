import { Leaf, Droplets, ShieldCheck, Truck, Sparkles, Heart, CheckCircle, ArrowRight } from 'lucide-react';

const features = [
  {
    name: 'Clean Ingredients',
    description: 'Formulated without parabens, sulfates, phthalates, or synthetic fragrances. Pure, potent botanicals only.',
    icon: Leaf,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20'
  },
  {
    name: 'Science-Backed Formulas',
    description: 'Clinically tested and dermatologist-approved for visible, measurable results you can trust.',
    icon: ShieldCheck,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20'
  },
  {
    name: 'Intense Hydration',
    description: 'Advanced hydrating complexes deliver 72 hours of continuous moisture for plump, dewy skin.',
    icon: Droplets,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20'
  },
  {
    name: 'Free Shipping & Returns',
    description: 'Complimentary shipping on all orders over $50. 30-day satisfaction guarantee.',
    icon: Truck,
    color: 'text-rose-500',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/20'
  },
];

export default function USPs() {
  return (
    <div className="relative bg-gradient-to-b from-background to-muted/30 py-24 sm:py-32 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-72 bg-gradient-to-r from-primary/5 to-secondary/5 transform -skew-y-3 -translate-y-16"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-primary/5 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/5 rounded-full blur-xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl lg:text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Why Choose Luminae</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tight text-foreground">
            The <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Luminae</span> Promise
          </h2>
          
          <p className="mt-6 text-xl leading-8 text-muted-foreground max-w-2xl mx-auto">
            Confidence in every bottle. We are committed to transparency, quality, and results you can see and feel.
          </p>
        </div>
        
        <div className="mx-auto mt-20 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <div 
                key={feature.name} 
                className="relative group"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color.replace('text', 'from')} to-transparent opacity-0 group-hover:opacity-20 blur transition-all duration-300 rounded-3xl`}></div>
                
                <div className="relative bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50 hover:border-primary/30 transition-all duration-300 h-full">
                  <div className="flex items-start gap-6">
                    <div className={`flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-xl ${feature.bgColor} ${feature.borderColor} border group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className={`h-7 w-7 ${feature.color}`} aria-hidden="true" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                        {feature.name}
                        <div className="w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                      
                      <div className="mt-4 flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span>Learn more</span>
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Additional trust indicators */}
        <div className="mt-20 pt-12 border-t border-border/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '98%', label: 'Natural Ingredients' },
              { value: '10K+', label: 'Happy Customers' },
              { value: '4.9/5', label: 'Customer Rating' },
              { value: '72H', label: 'Hydration Lasts' }
            ].map((stat, index) => (
              <div key={index} className="space-y-3">
                <div className="text-3xl md:text-4xl font-bold text-foreground bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* CTA section */}
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full px-6 py-3 transition-all duration-300 group">
            <span>Explore Our Products</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          <p className="mt-4 text-sm text-muted-foreground flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>30-day satisfaction guarantee</span>
          </p>
        </div>
      </div>
    </div>
  );
}