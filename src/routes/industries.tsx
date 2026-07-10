import { createFileRoute } from '@tanstack/react-router'
import { Factory, HardHat, Building2, Waves, Tractor, Zap } from 'lucide-react'
import { PageBanner } from '@/components/site/PageBanner'
import { SectionHeading } from '@/components/site/SectionHeading'
import { InquiryForm } from '@/components/site/InquiryForm'

export const Route = createFileRoute('/industries')({
  head: () => ({
    meta: [
      { title: 'Industries — PCG Lubrication' },
      {
        name: 'description',
        content: 'Servo lubrication solutions for manufacturing, construction, mining, power plants, marine and agriculture sectors.',
      },
    ],
  }),
  component: IndustriesPage,
})

const industries = [
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'Servo lubricants designed to improve equipment efficiency, reduce downtime and support reliable plant operations.',
  },
  {
    icon: Building2,
    title: 'Construction',
    description: 'Lubrication solutions for excavators, loaders, cranes and heavy construction equipment.',
  },
  {
    icon: HardHat,
    title: 'Mining',
    description: 'High-performance lubricants for harsh operating environments where equipment reliability matters most.',
  },
  {
    icon: Zap,
    title: 'Power Plants',
    description: 'Reliable turbine and transformer oils for uninterrupted operations and long-term performance.',
  },
  {
    icon: Waves,
    title: 'Marine',
    description: 'Premium lubrication solutions for marine engines, deck equipment and onboard machinery.',
  },
  {
    icon: Tractor,
    title: 'Agriculture',
    description: 'Lubricants for tractors, harvesters and other agricultural machinery used in demanding field conditions.',
  },
]

function IndustriesPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
        eyebrow="Industries"
        title="Servo solutions for"
        highlight="every sector"
        description="Practical lubrication support for heavy-duty operations across India."
      />

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries we support"
            title="Built for"
            highlight="critical operations"
            description="Our product and technical support approach is shaped around the working conditions of each sector."
          />
          <div className="mt-14 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {industries.map((industry) => (
              <div key={industry.title} className="rounded-3xl border border-border bg-card p-8 shadow-card">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-orange-gradient">
                  <industry.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-navy">{industry.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-7">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-orange">Technical support</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-3">
              Need the right lubrication solution for your industry?
            </h2>
            <p className="mt-4 text-muted-foreground leading-7">
              Our technical team can help you review equipment requirements and identify suitable Servo lubricants for your plant, fleet or facility.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  )
}
     
