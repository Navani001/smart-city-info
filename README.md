# SmartCity Portal

A comprehensive web application for discovering and exploring city resources including schools, hospitals, and tourist attractions. Built with modern web technologies and designed with industry-standard UI/UX principles.

## Features

### Core Functionality
- **Dynamic Search & Filter System**: Advanced search capabilities with multiple filter options including category, rating, distance, and sorting preferences
- **Light & Dark Mode**: Seamless theme switching with persistent user preferences
- **Responsive Design**: Fully responsive layout that works perfectly on mobile, tablet, and desktop devices
- **Multiple Categories**:
  - Schools Directory with detailed information and facilities
  - Healthcare Directory with emergency contact details
  - Tourist Attractions with ratings and visitor information

### Pages Included
- **Home**: Attractive landing page with hero section, category cards, and statistics
- **Schools**: Comprehensive listing of educational institutions with search and filters
- **Hospitals**: Healthcare facilities directory with emergency information
- **Tourist Attractions**: Discover amazing places with detailed descriptions
- **Search**: Universal search page for finding anything across all categories
- **Feedback**: User-friendly feedback form with validation
- **About**: Information about the platform and mission
- **Contact**: Contact form with business information
- **Privacy Policy**: Detailed privacy policy
- **Terms of Service**: Complete terms and conditions
- **Cookie Policy**: Information about cookie usage

### Design Features
- Clean and modern UI/UX following industry standards
- Smooth animations and transitions
- Accessible color schemes for both themes
- Icon-based navigation with Lucide icons
- Card-based layouts for better content organization
- Gradient accents and shadow effects
- Interactive hover effects
- Mobile-first responsive design

## Technology Stack

- **Framework**: Next.js 15.2.2 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: HeroUI
- **Theme Management**: next-themes
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Inter, Poppins, Geist)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd smartCityPortal
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
smartCityPortal/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── page.tsx           # Home page
│   │   ├── layout.tsx         # Root layout with Header/Footer
│   │   ├── globals.css        # Global styles
│   │   ├── schools/           # Schools directory page
│   │   ├── hospitals/         # Hospitals directory page
│   │   ├── attractions/       # Tourist attractions page
│   │   ├── search/            # Universal search page
│   │   ├── feedback/          # Feedback form page
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   ├── privacy/           # Privacy policy page
│   │   ├── terms/             # Terms of service page
│   │   └── cookies/           # Cookie policy page
│   ├── components/            # Reusable components
│   │   ├── Header.tsx         # Navigation header
│   │   ├── Footer.tsx         # Site footer
│   │   └── SearchFilter.tsx   # Search and filter component
│   └── contexts/              # React contexts
│       └── ThemeContext.tsx   # Theme management context
├── public/                    # Static assets
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind configuration
└── tsconfig.json            # TypeScript configuration
```

## Key Features Explained

### 1. Header Component
- Fully responsive navigation with mobile hamburger menu
- Theme toggle button for light/dark mode switching
- Smooth animations and transitions
- Fixed positioning with scroll-based styling
- Logo with hover effects

### 2. Footer Component
- Multi-column responsive layout
- Social media links
- Contact information
- Quick links to all pages
- Copyright and legal links

### 3. SearchFilter Component
- Real-time search with debouncing
- Multiple filter options (category, rating, distance, sort)
- Collapsible filter panel
- Clear filters functionality
- Fully responsive design

### 4. Theme System
- Custom ThemeContext using React Context API
- Integration with next-themes for persistence
- Smooth transitions between themes
- Support for system preferences

## Customization Guide

### Theme Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      // Add your custom colors here
    }
  }
}
```

### Content Updates
All content is easily modifiable in the respective page files:
- Schools data: `src/app/schools/page.tsx`
- Hospitals data: `src/app/hospitals/page.tsx`
- Attractions data: `src/app/attractions/page.tsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Optimized images and assets
- Code splitting and lazy loading
- Fast page transitions with Next.js
- Minimal bundle size
- Server-side rendering where beneficial

## Accessibility

- Semantic HTML5 structure
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast color schemes
- Responsive text sizing
- Focus indicators

## Best Practices Implemented

- TypeScript for type safety
- Component-based architecture
- Reusable utility components
- Consistent naming conventions
- Clean code structure
- Proper error handling
- Form validation
- Mobile-first responsive design
- SEO-friendly structure
- Performance optimization

## Future Enhancement Ideas

- Google Maps integration
- User authentication system
- User reviews and ratings
- Advanced filtering options
- Location-based search with GPS
- Social sharing functionality
- Print-friendly views
- Multi-language support
- Progressive Web App (PWA) features

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## License

This project is licensed under the MIT License.

## Contact

For questions or support, visit the Contact page or email info@smartcity.com

## Acknowledgments

- Next.js team for the framework
- Tailwind CSS for utility-first styling
- HeroUI for component library
- Lucide for beautiful icons
- Google Fonts for typography

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
