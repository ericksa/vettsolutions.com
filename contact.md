---
layout: default
title: "Contact"
description: "Contact Vet Tech Solutions for federal IT consulting services"
permalink: /contact/
---
<section class="section">
<div class="container text-center">
<div class="section-badge">Contact Us</div>
<h1 class="section-title mb-md">Get in Touch</h1>
<p class="lead">We're ready to discuss how Vet Tech Solutions can support your agency's IT initiatives.</p>
</div>
</section>

<section class="section">
<div class="container">
<div class="grid grid-2 gap-3xl">
<div>
<h2 class="mb-md">Contact Information</h2>

<div class="contact-info mb-lg">
<div class="contact-item">
<span class="contact-label">Email</span>
<a href="mailto:aerickson@vettsolutions.com" class="contact-value">aerickson@vettsolutions.com</a>
</div>

<div class="contact-item">
<span class="contact-label">Phone</span>
<a href="tel:2313437221" class="contact-value">231-343-7221</a>
</div>

<div class="contact-item">
<span class="contact-label">Address</span>
<span class="contact-value">914 Benston Road, Whitehall, MI 49461</span>
</div>

<div class="contact-item">
<span class="contact-label">Business Hours</span>
<span class="contact-value">Monday-Friday: 9:00 AM - 5:00 PM EST</span>
</div>
</div>

<h3 class="mb-md">Quick Actions</h3>
<div class="cta-group">
<a href="/assets/pdf/capability-statement.pdf" class="btn btn-primary" download>
Download Capability Statement
</a>
<a href="/contact/" class="btn btn-secondary" target="_blank">
Book a Free Call
</a>
</div>
</div>

<div>
<h3 class="mb-md">Book a Consultation</h3>
<p class="mb-md">Schedule a free 30-minute discovery call to discuss your project needs.</p>

<div class="calendar-embed mb-md">
<iframe src="/contact/" style="border: 0; width: 100%; height: 400px; border-radius: 12px;"
title="Book a consultation with Vet Tech Solutions"
referrerpolicy="no-referrer-when-downgrade"></iframe>
</div>

<h4 class="mb-sm">Contact Form</h4>
<form action="https://api.web3forms.com/submit" method="POST" x-data="{ submitting: false }" @submit.prevent="submitting = true">
<input type="hidden" name="access_key" value="YOUR_WEB3FORMS_KEY">
<input type="hidden" name="redirect" value="/thank-you/">

<div class="form-grid">
<div class="form-group">
<label for="name">Name</label>
<input type="text" id="name" name="name" required class="form-input">
</div>

<div class="form-group">
<label for="email">Email</label>
<input type="email" id="email" name="email" required class="form-input">
</div>

<div class="form-group full-width">
<label for="phone">Phone</label>
<input type="tel" id="phone" name="phone" class="form-input">
</div>

<div class="form-group full-width">
<label for="organization">Organization</label>
<input type="text" id="organization" name="organization" class="form-input">
</div>

<div class="form-group full-width">
<label for="subject">Subject</label>
<select id="subject" name="subject" class="form-select">
<option value="">Select a topic</option>
<option value="Capability Statement">Request Capability Statement</option>
<option value="Services Inquiry">Services Inquiry</option>
<option value="Partnership">Partnership Opportunity</option>
<option value="Other">Other Question</option>
</select>
</div>

<div class="form-group full-width">
<label for="message">Message</label>
<textarea id="message" name="message" rows="5" required class="form-textarea" placeholder="Describe your project or question..."></textarea>
</div>
</div>

<button type="submit" class="btn btn-primary" :disabled="submitting">
<span x-show="!submitting">Send Message</span>
<span x-show="submitting">Sending...</span>
</button>
</form>
</div>
</div>
</div>
</section>

<section class="section section-alt">
<div class="container text-center">
<h2 class="section-title mb-md">Past Performance</h2>
<p class="lead">Trusted by federal agencies and prime contractors across DoD, VA, HHS, and DOJ</p>

<div class="grid grid-3 gap-lg max-w-4xl mx-auto">
<div class="cert-card text-center">
<h3>Air Force</h3>
<p class="text-muted">Cloud Migration & Microservices Modernization</p>
</div>
<div class="cert-card text-center">
<h3>DoD</h3>
<p class="text-muted">Secure Data Integration & Legacy Systems</p>
</div>
<div class="cert-card text-center">
<h3>VA</h3>
<p class="text-muted">Healthcare IT & HL7 Integration</p>
</div>
</div>
</div>
</section>