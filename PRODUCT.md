# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: decision-makers at corporate and institutional organisations in Uganda and East Africa who are commissioning an office fit-out or refurbishment. They are facilities heads, directors, executive offices and procurement/tender leads at companies, banks, insurers, telecoms, UN agencies and NGOs, and government bodies. They are judging whether Enchen can be trusted with a high-visibility, budget-accountable project, often an empty shell that has to become a working office. Usually they are comparing firms or preparing a shortlist.

Secondary, served by the same site but not the primary audience: high-end residential clients and developers (villas, gated estates, apartment complexes) and diplomatic missions (embassies, consulates, official residences).

## Product Purpose

The marketing and portfolio site for Enchen Creative Hub, a turnkey architectural and interior design firm based in Nakasero, Kampala. The site exists to persuade prospective clients that Enchen can take a space from concept to handover, and to turn that into an enquiry. Success is a qualified enquiry through the contact form (`/api/contact`, which emails the studio) or a direct call or email.

## Positioning

Turnkey delivery under one team. Enchen handles every phase: brief and site assessment, concept and mood boards, 3D visualisation, drawings and Bills of Quantities, procurement, site supervision, installation and handover. The client deals with one accountable firm instead of separately managing a designer, a QS and contractors. The firm pairs this with brand-aligned workplace design: interiors that carry the client's corporate identity, not generic fit-outs.

Stated mission: harness creativity and technology to deliver standout design that keeps clients ahead. Stated vision: become Africa's leading turnkey interior design company, recognised for quality, boldness and innovation.

## Operating Context

- Clients evaluate the firm mostly through finished project case studies, a recognisable client list, and the six-step process (Brief & Scope → Concept → 3D, drawings & BOQs → Procurement → Site supervision → Installation & handover).
- Institutional buyers commonly run procurement or tender processes; project management and consultancy (contractor coordination, procurement and tender management) is offered as a service in its own right.
- The services offered are Office Design and Branding (core), Project Management and Consultancy, residential interiors, and diplomatic/official spaces.

## Capabilities and Constraints

- Pages: Home, About, Services, Portfolio (index and per-project case studies), Testimonials, Contact.
- Portfolio projects are JSON case studies in `src/lib/projects/`. They are published only when listed in `src/lib/projects/index.ts`, and some, such as NITA Reception & Lounge, are deliberately hidden.
- The contact form has two entry points (contact page, homepage quick enquiry) and sends an email to the studio. There is no CMS, client portal, booking or pricing.
- Contact details: info@enchencreative.com is the only public email address; don't use `hello@` or any other address. Phone +256 752 606 904. Location: Nakasero, Kampala, Uganda.
- Canonical domain: https://www.enchencreative.com.
- Founding year: 2024 (confirmed by the studio, December 2026).

## Brand Commitments

- Name: "Enchen Creative Hub" (short form "Enchen").
- Logo assets live in `static/images/` (full logo, icon logo, text logo, white nav logo variants).
- Voice is confident, precise and client-first: "We listen first, design second", "One team, one vision", "Every detail considered". British spelling (organisation, visualisation, prioritise).

## Evidence on Hand

- **Completed projects** (case studies with photography in `static/images/projects/`): Padre Pio Insurance, Wilken Telecom offices, FAO Uganda offices, Finance Trust Bank, NITA Executive Director's Office, a private residence. NITA Reception & Lounge exists but is hidden.
- **Client logos** (`static/images/clients/`): APA Insurance, FAO, Finance Trust Bank, Moroccan Consulate, NITA, Padre Pio, Pride Bank, Wilken Telecom.
- **Testimonials:** real client feedback. The named attributions in `src/lib/testimonials.ts` (including Sarah Nakigozi and Robert Ssebayiga) were confirmed genuine by the studio in December 2026. Don't add new quotes or invent attributions.
- **Team section and stats bar:** placeholders, intentionally hidden. The names, bios and figures in `TeamSection.svelte` and the stats data are not confirmed, so don't publish them or cite them as fact. Real team bios and numbers have to come from the studio.
- **Timeline** (`OurTimeline.svelte`, hidden): describes real-sounding milestones (banking-hall prototype, consulate, telecom fit-out) but is unconfirmed.

## Product Principles

1. Lead with finished work. Real projects and recognisable institutional clients are the strongest argument, so let them carry the case.
2. Prove turnkey accountability. Every surface should reinforce that one team owns the project from brief to handover.
3. Speak to institutional buyers. Clarity, credibility and process matter more than spectacle to a director or procurement lead, and enquiry paths should stay obvious.
4. Never fabricate proof. Only confirmed projects, clients, quotes and figures appear on the site, and placeholder content stays hidden until it's real.
