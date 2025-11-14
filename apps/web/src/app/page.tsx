import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Music, Zap, Users, Download, Code, TrendingUp } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Music className="h-6 w-6" />
            <span className="text-xl font-bold">Plugin Web</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/marketplace" className="text-sm font-medium hover:underline">
              Marketplace
            </Link>
            <Link href="/docs" className="text-sm font-medium hover:underline">
              Docs
            </Link>
            <Link href="/app/dashboard">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/app/editor">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container flex flex-col items-center justify-center gap-4 py-24 text-center md:py-32">
        <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm">
          <Zap className="h-4 w-4 text-yellow-500" />
          <span>Build professional audio plugins in your browser</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Create Audio Plugins
          <br />
          <span className="text-primary">Without Writing Code</span>
        </h1>
        <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
          Visual node-based editor for musicians. Build anything from simple effects to complex
          synthesizers. Real-time preview, MIDI support, and export to multiple formats.
        </p>
        <div className="flex gap-4">
          <Link href="/app/editor">
            <Button size="lg" className="gap-2">
              <Code className="h-5 w-5" />
              Start Building
            </Button>
          </Link>
          <Link href="/marketplace">
            <Button size="lg" variant="outline" className="gap-2">
              <TrendingUp className="h-5 w-5" />
              Explore Marketplace
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-24">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter sm:text-4xl">
          Everything You Need to Create Amazing Plugins
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={<Music className="h-10 w-10" />}
            title="Visual Node Editor"
            description="Drag-and-drop audio processing nodes. Connect oscillators, filters, effects, and modulators with visual cables."
          />
          <FeatureCard
            icon={<Zap className="h-10 w-10" />}
            title="Real-Time Processing"
            description="Hear your changes instantly. Web Audio API + AudioWorklet for professional-grade, low-latency audio."
          />
          <FeatureCard
            icon={<Users className="h-10 w-10" />}
            title="Collaborate"
            description="Real-time multiplayer editing. Work with other musicians, share feedback, and build together."
          />
          <FeatureCard
            icon={<Download className="h-10 w-10" />}
            title="Multi-Format Export"
            description="Export as Web Audio Module (WAM), standalone HTML, or native VST3/AU plugins."
          />
          <FeatureCard
            icon={<Code className="h-10 w-10" />}
            title="No Code Required"
            description="Built for musicians, not programmers. All controls are visual, intuitive, and music-focused."
          />
          <FeatureCard
            icon={<TrendingUp className="h-10 w-10" />}
            title="Marketplace"
            description="Share your creations, discover plugins from the community, and monetize preset packs."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t bg-muted/50 py-24">
        <div className="container flex flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Ready to Build Your First Plugin?
          </h2>
          <p className="max-w-[600px] text-lg text-muted-foreground">
            Join thousands of musicians creating unique sounds. Start for free, no credit card
            required.
          </p>
          <Link href="/app/editor">
            <Button size="lg" className="gap-2">
              Launch Editor
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <Music className="h-5 w-5" />
            <span className="text-sm font-medium">Plugin Web</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 Plugin Web. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/docs" className="text-sm hover:underline">
              Documentation
            </Link>
            <Link href="/privacy" className="text-sm hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm hover:underline">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-card p-6 transition-shadow hover:shadow-lg">
      <div className="text-primary">{icon}</div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
