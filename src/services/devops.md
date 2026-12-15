---
title: DevOps Automation | Vet Tech Solutions
description: CI/CD, automated deployment, and infrastructure automation for federal government systems.
---

<div class="section section-light">
  <div class="container">
    <div class="section-header">
      <div class="badge badge-primary">DevOps</div>
      <h1 class="section-title">DevOps & CI/CD Automation</h1>
      <p class="text-muted">Secure automated deployment pipelines for federal systems</p>
    </div>
    
    <div class="grid cols-2">
      <div>
        <h3>Secure Delivery Pipelines</h3>
        <p>Automated deployment with security scanning and infrastructure management.</p>
        
        <h4>Automation Services</h4>
        <ul class="feature-list-small">
          <li><strong>CI/CD Pipelines:</strong> GitHub Actions, Jenkins, and GitLab CI</li>
          <li><strong>Container Orchestration:</strong> Kubernetes, ECS, and OpenShift</li>
          <li><strong>Infrastructure as Code:</strong> Terraform, Ansible, and CloudFormation</li>
          <li><strong>Security Scanning:</strong> Snyk, SonarQube, and OWASP ZAP integration</li>
        </ul>
        
        <h4>Monitoring & Observability</h4>
        <ul class="feature-list-small">
          <li><strong>CloudWatch:</strong> AWS monitoring and alerting</li>
          <li><strong>OpenTelemetry:</strong> Distributed tracing and metrics</li>
          <li><strong>Logging:</strong> Centralized log aggregation and analysis</li>
          <li><strong>Performance:</strong> Load testing and capacity planning</li>
        </ul>
        
        <a href="/contact/" class="btn btn-primary mt-3">Setup Your CI/CD Pipeline</a>
      </div>
      
      <div class="card">
        <h4>Tools We Use</h4>
        <ul class="technology-list">
          <li><span class="badge badge-primary">GitHub Actions</span></li>
          <li><span class="badge badge-secondary">Terraform</span></li>
          <li><span class="badge badge-secondary">Kubernetes EKS</span></li>
          <li><span class="badge badge-secondary">Docker</span></li>
          <li><span class="badge badge-secondary">SonarQube</span></li>
          <li><span class="badge badge-secondary">Snyk</span></li>
          <li><span class="badge badge-secondary">CloudWatch</span></li>
        </ul>
      </div>
    </div>
    
    <div class="mt-5">
      <h4>DevOps Projects</h4>
      <div class="grid cols-3">
        <div class="card">
          <h5>Air Force CI/CD</h5>
          <p class="text-muted">Built GitHub Actions pipelines with security scanning for DoD microservices.</p>
        </div>
        <div class="card">
          <h5>VA Platform Deployment</h5>
          <p class="text-muted">Containerized legacy applications for Kubernetes deployment on EKS.</p>
        </div>
        <div class="card">
          <h5>DoD Monitoring</h5>
          <p class="text-muted">Implemented observability stack with OpenTelemetry for operational insight.</p>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
.feature-list-small {
  list-style: none;
  padding-left: 0;
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 1rem 0;
}

.feature-list-small li {
  padding-left: 1.5rem;
  position: relative;
  margin-bottom: 0.25rem;
}

.feature-list-small li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: #0ea5e9;
  font-weight: 700;
}

.technology-list {
  list-style: none;
  padding-left: 0;
  display: grid;
  gap: 0.5rem;
}

.mb-3 {
  margin-bottom: 1rem;
}

.mt-3 {
  margin-top: 1rem;
}

.mt-5 {
  margin-top: 2rem;
}

@media (max-width: 1024px) {
  .grid.cols-2 {
    grid-template-columns: 1fr;
  }
}
</style>