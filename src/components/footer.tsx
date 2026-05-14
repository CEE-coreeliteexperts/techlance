'use client'

import { motion } from 'framer-motion'
import { Separator } from '@/components/ui/separator'

const footerLinks = {
  Services: [
    'Web Development',
    'Mobile Apps',
    'Cloud Engineering',
    'AI/ML Development',
    'UI/UX Design',
    'Digital Marketing',
  ],
  Company: [
    'About Us',
    'Our Process',
    'Case Studies',
    'Careers',
    'Blog',
    'Contact',
  ],
  Industries: [
    'Fintech',
    'Healthcare',
    'SaaS',
    'E-Commerce',
    'Logistics',
    'Education',
  ],
}

const socialLinks = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Dribbble', href: '#' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-10 lg:py-14 grid grid-cols-2 md:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center mb-5">
              <span className="text-xl font-bold tracking-tight text-foreground">
                Tech
              </span>
              <span className="text-xl font-bold tracking-tight text-primary">
                Lance
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mb-6">
              Premium digital agency delivering enterprise-grade solutions for
              startups and Fortune 500 companies worldwide.
            </p>
            <div className="flex gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground/60 hover:text-primary transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <Separator className="bg-border/30" />
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/60">
            {currentYear} TechLance. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors duration-300"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground/60 hover:text-muted-foreground transition-colors duration-300"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
