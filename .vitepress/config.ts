import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Vet Tech Solutions - SDVOSB Government IT Consulting',
  description: 'Veteran-owned IT consulting for federal agencies. AWS, Cybersecurity, DevOps.',
  base: '/',
  srcDir: 'src',
  cleanUrls: true,
  ignoreDeadLinks: true,
  
  themeConfig: {
    siteName: 'Vet Tech Solutions (VTS Consulting)',
    logo: '/logo.png',
    
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about/' },
      { text: 'Services', link: '/services/' },
      { text: 'Past Performance', link: '/past-performance/' },
      { text: 'Contact', link: '/contact/' }
    ],
    
    footer: {
      copyright: '© 2026 Vet Tech Solutions LLC. All rights reserved.',
      message: 'Service-Disabled Veteran-Owned Small Business (SDVOSB)',
      links: [
        {
          title: 'Company',
          content: [
            { text: 'About Us', link: '/about/' },
            { text: 'Contact', link: '/contact/' }
          ]
        },
        {
          title: 'Services',
          content: [
            { text: 'AWS Cloud', link: '/services/' },
            { text: 'Java/Spring Boot', link: '/services/' },
            { text: 'Cybersecurity', link: '/services/' },
            { text: 'DevOps', link: '/services/' }
          ]
        },
        {
          title: 'Resources',
          content: [
            { text: 'Past Performance', link: '/past-performance/' },
            { text: 'Capability Statement', link: '/capability-statement.pdf', download: 'VTS-Capability-Statement.pdf' }
          ]
        },
        {
          title: 'Certifications',
          content: [
            { text: 'SDVOSB Verified', link: '/about/' },
            { text: 'VOSB Registered', link: '/about/' },
            { text: 'SAM.gov UEI', link: '/about/' }
          ]
        },
        {
          title: 'Legal',
          content: [
            { text: 'Privacy Policy', link: '/privacy/' },
            { text: 'Terms of Service', link: '/terms/' },
            { text: 'Accessibility', link: '/accessibility/' }
          ]
        }
      ]
    },
    
    socialLinks: [
      { icon: 'linkedin', link: 'https://www.linkedin.com/company/vetttechsolutions' }
    ],
    
    editLink: {
      pattern: 'https://github.com/ericksa/vettsolutions.com/edit/main/:path',
      text: 'Edit this page on GitHub'
    }
  },
  
  // Head tags for SEO
  head: [
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['link', { rel: 'canonical', href: 'https://vettsolutions.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Sans+Pro:wght@400;600;700&display=swap', rel: 'stylesheet' }]
  ],
  
  // Markdown configuration
  markdown: {
    markdownIt: {
      html: true,
      linkify: true,
      typographer: true
    },
    theme: {
      lineHeight: 1.6
    }
  },
  
  // Customize VitePress theme
  appearance: {
    default: 'light',
    selectable: ['light', 'dark']
  }
})