---
layout: default
title: {{ site.data.business.business.name }}
description: {{ site.data.business.business.description }}
permalink: /
---

<!-- Hero Section -->
<section class="hero">
  <div class="container text-center">
    <div class="hero-badge">
      SBA-Verified SDVOSB | UEI: {{ site.data.business.registrations.uei }}
    </div>
    
    <h1 class="hero-title">Enterprise IT Solutions</h1>
    <p class="lead">{{ site.data.business.business.tagline }}</p>
    
    <p class="hero-subtitle">
      Delivering FedRAMP-compliant cloud solutions, cybersecurity, and DevOps to federal agencies.
      20+ years of military-informed discipline behind every project.
    </p>
    
    <div class="hero-actions gap-lg">
      <a href="{{ site.baseurl }}/assets/pdf/capability-statement.pdf" class="btn btn-primary" download>
        Download Capability Statement
      </a>
      <a href="{{ site.baseurl }}/services/" class="btn btn-secondary">
        View Our Services
      </a>
      <a href="{{ site.data.business.booking_link }}" class="btn btn-outline" target="_blank">
        Book a Free Call
      </a>
    </div>
    
    <div class="hero-stats grid grid-3 gap-lg mt-4xl">
      <div class="stat-card">
        <div class="stat-value">20+</div>
        <div class="stat-label">Years Experience</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">Secret</div>
        <div class="stat-label">Security Clearance</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">100%</div>
        <div class="stat-label">Veteran Commitment</div>
      </div>
    </div>
  </div>
</section>

<!-- Services Overview -->
<section class="section">
  <div class="container">
    <div class="text-center mb-4xl">
      <h2 class="section-title mb-md">Trusted by Federal Agencies</h2>
      <p class="text-muted">Department of Defense • VA • HHS • DOJ • Federal Partners</p>
    </div>
    
    <div class="grid grid-3">
      {% for service in site.data.business.services limit:3 %}
      <div class="service-card">
        <div class="service-icon">{{ service.icon }}</div>
        <h3 class="service-title">{{ service.title }}</h3>
        <p class="service-description">{{ service.description }}</p>
        <ul class="service-features">
          {% for feature in service.features limit:4 %}
          <li>{{ feature }}</li>
          {% endfor %}
        </ul>
        <a href="{{ site.baseurl }}/services/{{ service.id }}/" class="btn btn-outline mt-sm">
          Learn More
        </a>
      </div>
      {% endfor %}
    </div>
  </div>
</section>

<!-- Certifications -->
<section class="section section-alt">
  <div class="container text-center">
    <h2 class="section-title mb-lg">Verified & Compliant</h2>
    <div class="grid grid-4 gap-lg mb-4xl">
      <div class="cert-card text-center">
        <div class="cert-icon">🛡️</div>
        <h3>SDVOSB</h3>
        <p class="text-muted">SBA-Verified Service-Disabled Veteran-Owned</p>
      </div>
      <div class="cert-card text-center">
        <div class="cert-icon">📋</div>
        <h3>UEI: {{ site.data.business.registrations.uei }}</h3>
        <p class="text-muted">SAM.gov Registered</p>
      </div>
      <div class="cert-card text-center">
        <div class="cert-icon">📞</div>
        <h3>Security Clearance</h3>
        <p class="text-muted">Active Secret (valid through 2027)</p>
      </div>
      <div class="cert-card text-center">
        <div class="cert-icon">🏆</div>
        <h3>NAICS Codes</h3>
        <p class="text-muted">541511, 541519, 541690, 518210</p>
      </div>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="section">
  <div class="container text-center">
    <div class="cta-box">
      <h2 class="cta-title mb-md">Ready to Get Started?</h2>
      <p class="cta-subtitle mb-lg">As a verified SDVOSB, we're ready to support your federal contracting needs.</p>
      <a href="{{ site.data.business.booking_link }}" class="btn btn-primary btn-lg" target="_blank">
        Book a Free Consultation
      </a>
    </div>
  </div>
</section> # small edit
