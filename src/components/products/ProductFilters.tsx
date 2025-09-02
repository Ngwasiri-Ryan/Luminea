"use client";

import {
  getProductCategories,
  getProductConcerns,
  getProductFinishes,
} from "@/lib/data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

type ProductFiltersProps = {
    filters: {
        categories: string[];
        concerns: string[];
        finishes: string[];
        priceRange: [number, number];
    };
    onFilterChange: (type: keyof ProductFiltersProps['filters'], value: string | [number, number]) => void;
    onReset: () => void;
};

export default function ProductFilters({ filters, onFilterChange, onReset }: ProductFiltersProps) {
  const categories = getProductCategories();
  const concerns = getProductConcerns();
  const finishes = getProductFinishes();

  const handleCheckboxChange = (type: 'categories' | 'concerns' | 'finishes', value: string) => {
    onFilterChange(type, value);
  };

  return (
    <div className="lg:sticky lg:top-24">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Filters</h3>
            <Button variant="ghost" size="sm" onClick={onReset}>Reset</Button>
        </div>
      <Accordion type="multiple" defaultValue={['category', 'price', 'concern', 'finish']} className="w-full">
        <AccordionItem value="category">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={`cat-${category}`}
                    checked={filters.categories.includes(category)}
                    onCheckedChange={() => handleCheckboxChange('categories', category)}
                  />
                  <Label htmlFor={`cat-${category}`} className="font-normal">{category}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
             <Slider
                defaultValue={[0, 100]}
                max={100}
                step={1}
                value={filters.priceRange}
                onValueChange={(value) => onFilterChange('priceRange', [value[0], value[1]])}
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>${filters.priceRange[0]}</span>
                <span>${filters.priceRange[1]}</span>
              </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="concern">
          <AccordionTrigger>Skin Concern</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {concerns.map((concern) => (
                <div key={concern} className="flex items-center space-x-2">
                  <Checkbox
                    id={`con-${concern}`}
                    checked={filters.concerns.includes(concern)}
                    onCheckedChange={() => handleCheckboxChange('concerns', concern)}
                   />
                  <Label htmlFor={`con-${concern}`} className="font-normal">{concern}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="finish">
          <AccordionTrigger>Finish</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {finishes.map((finish) => (
                <div key={finish} className="flex items-center space-x-2">
                   <Checkbox
                    id={`fin-${finish}`}
                    checked={filters.finishes.includes(finish)}
                    onCheckedChange={() => handleCheckboxChange('finishes', finish)}
                   />
                  <Label htmlFor={`fin-${finish}`} className="font-normal">{finish}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
