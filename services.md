---
layout: default
title: Services - {{ site.data.business.business.name }}
description: AWS Cloud, Java/Spring Boot, Cybersecurity, DevOps, and Data Integration solutions
permalink: /services/
---

<section class="section">
  <div class="container text-center">
    <div class="section-badge">Our Services</div>
    <h1 class="section-title mb-md">Core Competency Areas</h1>
    <p class="lead">Enterprise IT solutions for federal agencies and DoD contractors</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid grid-2 gap-3xl">
      {% for service in site.data.business.services %}
      <div class="service-card">
        <div class="service-icon">{{ service.icon }}</div>
        <h3 class="service-title">{{ service.title }}</h3>
        <p class="service-description">{{ service.description }}</p>
        <ul class="service-features">
          {% for feature in service.features %}
          <li>{{ feature }}</li>
          {% endfor %}
        </ul>
        <div class="cta-group mt-md">
          <a href="{{ service.pdf }}" class="btn btn-outline" target="_blank">
            Download Brochure
          </a>
          <a href="#contact" class="btn btn-primary">
            Contact Us
          </a>
        </div>
      </div>
      {% endfor %}
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="text-center mb-4xl">
      <h2 class="section-title mb-md">Additional Capabilities</h2>
    </div>
    
    <div class="grid grid-3">
      <div class="service-card">
        <div class="service-icon">📊</div>
        <h3>Data Integration</h3>
        <p class="service-description">ETL pipelines, HL7/FHIR integration, and API connections for government healthcare systems.</p>
        <ul class="service-features">
          <li>HL7 V2/V3 and FHIR healthcare data</li>
          <li>Kafka streaming and event processing</li>
          <li>Data transformation pipelines</li>
          <li>API integrations across disparate systems</li>
        </ul>
      </div>
      
      <div class="service-card">
        <div class="service-icon">👥</div>
        <h3>Technical Leadership</h3>
        <p class="service-description">Agile delivery leadership, architecture consulting, and team mentorship for federal projects.</p>
        <ul class="service-features">
          <li>Agile/Scrum lead services</li>
          <li>Technical architecture consulting</li>
          <li>Team training and mentorship</li>
          <li>Contract performance support</li>
        </ul>
      </div>
      
      <div class="service-card">
        <div class="service-icon">🛠️</div>
        <h3>Digital Transformation</h3>
        <p class="service-description">Legacy system modernization, cloud migration, and process automation for government agencies.</p>
        <ul class="service-features">
          <li>Legacy system assessment</li>
          <li>Cloud migration planning</li>
          <li>Process automation</li>
          <li>Technology roadmap development</li>
        </ul>
      </div>
    </div>
  </div>
</section>