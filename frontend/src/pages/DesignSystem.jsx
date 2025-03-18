// src/pages/DesignSystem.jsx
import React from 'react';
import { Button, Card } from '../components/ui';
import ThemeCustomizer from '../components/ThemeCustomizer';

const ColorPalette = ({ title, colorName, shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] }) => (
  <div className="mb-6">
    <h3 className="text-lg font-medium mb-2">{title}</h3>
    <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
      {shades.map(shade => (
        <div key={shade} className="flex flex-col">
          <div 
            className={`h-12 rounded-md bg-${colorName}-${shade}`}
            title={`${colorName}-${shade}`}
          ></div>
          <span className="text-xs mt-1 text-text-secondary">{shade}</span>
        </div>
      ))}
    </div>
  </div>
);

const DesignSystem = () => {
  return (
    <div className="container mx-auto py-10 px-4 space-y-12">
      <header>
        <h1 className="text-3xl font-bold mb-2">Design System</h1>
        <p className="text-text-secondary">A comprehensive guide to our design system and components</p>
      </header>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4">Theme Customization</h2>
        <ThemeCustomizer />
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4">Color System</h2>
        <div className="space-y-8">
          <ColorPalette title="Primary Colors" colorName="primary" />
          <ColorPalette title="Secondary Colors" colorName="secondary" />
          <ColorPalette title="Accent Colors" colorName="accent" />
          
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <h3 className="text-lg font-medium mb-2">Success</h3>
              <div className="h-12 rounded-md bg-success"></div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Warning</h3>
              <div className="h-12 rounded-md bg-warning"></div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Error</h3>
              <div className="h-12 rounded-md bg-error"></div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Info</h3>
              <div className="h-12 rounded-md bg-info"></div>
            </div>
          </div>
        </div>
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4">Typography</h2>
        <div className="space-y-4">
          <div>
            <h1 className="text-4xl font-bold">Heading 1</h1>
            <p className="text-text-tertiary">text-4xl font-bold</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Heading 2</h2>
            <p className="text-text-tertiary">text-3xl font-semibold</p>
          </div>
          <div>
            <h3 className="text-2xl font-medium">Heading 3</h3>
            <p className="text-text-tertiary">text-2xl font-medium</p>
          </div>
          <div>
            <h4 className="text-xl font-medium">Heading 4</h4>
            <p className="text-text-tertiary">text-xl font-medium</p>
          </div>
          <div>
            <p className="text-base">Body text (base)</p>
            <p className="text-text-tertiary">text-base</p>
          </div>
          <div>
            <p className="text-sm">Small text</p>
            <p className="text-text-tertiary">text-sm</p>
          </div>
          <div>
            <p className="text-xs">Extra small text</p>
            <p className="text-text-tertiary">text-xs</p>
          </div>
        </div>
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4">Buttons</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-3">Button Variants</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success">Success</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-3">Button Sizes</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="xs">Extra Small</Button>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button size="xl">Extra Large</Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-3">Button States</h3>
            <div className="flex flex-wrap gap-4">
              <Button>Normal</Button>
              <Button disabled>Disabled</Button>
              <Button className="ring-2 ring-primary-500 ring-offset-2">Focused</Button>
            </div>
          </div>
        </div>
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <h3 className="text-lg font-medium mb-2">Basic Card</h3>
            <p className="text-text-secondary mb-4">This is a simple card component with default styling.</p>
            <Button variant="primary">Action</Button>
          </Card>
          
          <Card className="border border-border">
            <h3 className="text-lg font-medium mb-2">Card with Border</h3>
            <p className="text-text-secondary mb-4">This card has a border around it for additional definition.</p>
            <Button variant="outline">Action</Button>
          </Card>
          
          <Card className="shadow-lg">
            <h3 className="text-lg font-medium mb-2">Card with Shadow</h3>
            <p className="text-text-secondary mb-4">This card has an elevated appearance with a larger shadow.</p>
            <Button variant="ghost">Action</Button>
          </Card>
        </div>
      </section>
      
      {/* Add more component sections as needed */}
    </div>
  );
};

export default DesignSystem;