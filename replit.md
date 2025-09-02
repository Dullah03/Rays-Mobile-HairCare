# Overview

This is a multi-page static website for "Ray's Beauty & Barber", a mobile salon service specializing in in-home beauty care for seniors and homebound clients in the Seattle area. The business is owned by Ray Llarenas, a Certified Medical Assistant and licensed cosmetologist who provides professional salon services directly to clients' homes.

The site serves as a digital presence to showcase services, build trust with potential clients, and facilitate appointment booking through phone and text communication. It emphasizes accessibility, warmth, and professionalism to appeal to the target demographic of seniors and their families.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Static Site Structure**: Pure HTML/CSS/JavaScript multi-page application with no build process
- **Styling Framework**: Tailwind CSS via CDN for rapid development and consistent design system
- **Typography**: Simplified two-font system using Alex Brush for logo personality and DM Sans for all other text (headings, body, navigation)
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

### Design System
- **Color Palette**: Blue primary colors (#3b82f6 family) with warm neutral backgrounds for accessibility and trust
- **Component Structure**: Reusable card-based layouts for services, consistent button styles, and standardized spacing
- **Animation Strategy**: Subtle scroll-reveal animations using IntersectionObserver with respect for `prefers-reduced-motion`

### Page Architecture
- **Navigation**: Sticky header with mobile drawer navigation for easy access across devices
- **Content Strategy**: Eight dedicated pages covering all aspects of the business (Home, Services, Pricing, Areas, About, FAQ, Gallery, Contact)
- **Call-to-Action Flow**: Primary CTAs (Call/Text) prominently featured, secondary CTA (contact form) as backup option

### JavaScript Implementation
- **Configuration-Driven**: Central CONFIG object in `scripts.js` for easy content updates
- **Animation System**: Custom fade-in animations with staggered timing using IntersectionObserver
- **Accessibility Features**: Keyboard navigation support, focus management, and reduced motion preferences
- **Performance Optimizations**: BFCache handling and minimal JavaScript footprint

### Content Management Strategy
- **Developer Instructions**: Embedded comments in CSS and JavaScript files guide future content updates
- **Structured Data**: JSON-LD schema markup for local business SEO
- **Form Handling**: Contact forms use mailto fallback to avoid server dependencies

### Accessibility & SEO Implementation
- **Semantic HTML**: Proper heading hierarchy, semantic landmarks, and descriptive alt text
- **Focus Management**: Skip links, visible focus indicators, and logical tab order
- **SEO Optimization**: Meta descriptions, structured data, and semantic URL structure

## External Dependencies

### CDN Services
- **Tailwind CSS**: Frontend styling framework delivered via CDN for rapid development
- **Google Fonts**: Typography service providing Inter and Plus Jakarta Sans font families

### Third-Party Integrations
- **Google Fonts API**: For consistent typography across all pages
- **Schema.org**: Structured data markup for local business information and SEO enhancement

### Communication Channels
- **Phone System**: Primary booking method via tel: links (206-650-1544)
- **Email Integration**: Mailto links for contact forms and direct communication (rayemerald@hotmail.com)
- **Text Messaging**: Secondary booking method through SMS links

### Future Integration Points
- **Image Hosting**: Gallery section prepared for client photo integration
- **Social Media**: Footer placeholders for future social media links
- **Analytics**: Structure ready for Google Analytics or similar tracking implementation