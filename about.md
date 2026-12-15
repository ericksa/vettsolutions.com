---
layout: default
title: About Us - {{ site.data.business.business.name }}
description: Company story, mission, and leadership at Vet Tech Solutions
permalink: /about/
---

<section class="section">
  <div class="container">
    <div class="text-center mb-4xl">
      <h1 class="section-title mb-md">Veterans Leading Technical Excellence</h1>
      <p class="text-muted">{{ site.data.business.business.description }}</p>
    </div>
    
    <div class="grid grid-2 gap-3xl">
      <div>
        <h2 class="mb-md">Our Mission</h2>
        <p class="mb-md">
          <strong>{{ site.data.business.business.legal_name }}</strong> is an SBA-verified 
          Service-Disabled Veteran-Owned Small Business (SDVOSB) delivering enterprise 
          IT solutions to federal agencies.
        </p>
        <p class="mb-md">
          Led by {{ site.data.business.registrations.uei }}, we combine military precision 
          with cutting-edge technical expertise to solve complex government technology challenges.
        </p>
        
        <h3 class="mb-sm">Our Core Values</h3>
        <ul class="feature-list-small">
          <li><strong>Military Precision:</strong> Reliability, mission-focus, operational excellence</li>
          <li><strong>Security-First:</strong> Active Secret clearance with federal compliance expertise</li>
          <li><strong>Veteran-Focused:</strong> Dedicated to training and hiring fellow veterans</li>
          <li><strong>Transparent:</strong> Clear communication and reliable delivery</li>
        </ul>
      </div>
      
      <div class="text-center">
        <div class="logo-display mb-md">
          <img src="/assets/images/logo.png" alt="{{ site.data.business.business.name }} Logo" width="200" height="200" style="border-radius: 12px;">
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="text-center mb-4xl">
      <h2 class="section-title mb-md">Meet Our Leadership</h2>
    </div>
    
    <div class="grid grid-1 max-w-2xl mx-auto">
      <div class="card">
        <h3 class="card-title mb-sm">Adam Erickson</h3>
        <p class="text-muted mb-md">Founder & Principal Consultant</p>
        <p class="mb-sm">U.S. Army veteran with 20+ years of experience in federal IT consulting, cloud architecture, and cybersecurity compliance.</p>
        <p class="mb-sm"><strong>Credentials:</strong> AWS Certified Solutions Architect, Active Secret security clearance (valid through 2027)</p>
        <p><strong>Email:</strong> <a href="mailto:{{ site.data.business.contact.email }}">{{ site.data.business.contact.email }}</a></p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container text-center">
    <h2 class="section-title mb-lg">Verified & Compliant</h2>
    <div class="grid grid-4 gap-lg max-w-4xl mx-auto">
      <div class="cert-card text-center">
        <div class="cert-icon">✓</div>
        <h3>SDVOSB</h3>
        <p class="text-muted">SBA-Verified Service-Disabled Veteran-Owned Small Business</p>
      </div>
      <div class="cert-card text-center">
        <div class="cert-icon">✓</div>
        <h3>VOSB</h3>
        <p class="text-muted">Veteran-Owned Small Business Registered with VA</p>
      </div>
      <div class="cert-card text-center">
        <div class="cert-icon">✓</div>
        <h3>SAM.gov</h3>
        <p class="text-muted">Active UEI: {{ site.data.business.registrations.uei }}</p>
      </div>
      <div class="cert-card text-center">
        <div class="cert-icon">✓</div>
        <h3>CAGE Code</h3>
        <p class="text-muted">{{ site.data.business.registrations.cage }}</p>
      </div>
    </div>
  </div>
</section>

<section class="section section-dark text-center">
  <div class="container">
    <div class="max-w-2xl mx-auto">
      <h2 class="mb-md">Ready to Work With You?</h2>
      <p class="mb-lg">As a verified SDVOSB, we have direct access to federal contracting opportunities reserved for veteran-owned small businesses.</p>
      <a href="{{ site.data.business.booking_link }}" class="btn btn-primary btn-lg" target="_blank">
        Book a Free Consultation
      </a>
    </div>
  </div>
</section>