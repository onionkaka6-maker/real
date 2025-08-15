# Rishabh Sharma - Minecraft Developer Portfolio

A modern, responsive portfolio website for Minecraft server and plugin development services.

## 🎮 Features

- **Modern Design**: Dark theme with Minecraft-inspired green/blue accents
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Elements**: 
  - Animated 3D Minecraft cube
  - Smooth scrolling navigation
  - Skill progress bars
  - Portfolio filtering
  - Testimonial slider
  - Contact form with validation
- **Performance Optimized**: Fast loading with optimized animations
- **SEO Friendly**: Proper meta tags and semantic HTML

## 🚀 Sections

1. **Hero Section**: Eye-catching introduction with animated Minecraft cube
2. **About**: Personal story and statistics
3. **Skills**: Technical skills with animated progress bars
4. **Services**: Lifesteal setup, custom plugins, server optimization
5. **Portfolio**: Showcase of past projects with filtering
6. **Testimonials**: Client feedback slider
7. **Pricing**: Clear pricing packages
8. **Contact**: Multiple contact methods and contact form

## 🛠️ Technology Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Orbitron and Roboto fonts

## 📱 Responsive Design

The website is fully responsive and tested on:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎨 Customization

### Colors
The color scheme can be easily customized by modifying the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #00ff88;    /* Main green accent */
    --secondary-color: #0088ff;  /* Blue accent */
    --accent-color: #ff8800;     /* Orange accent */
    --bg-dark: #0a0a0a;         /* Main background */
    --bg-darker: #050505;       /* Darker background */
    --bg-card: #1a1a1a;        /* Card background */
}
```

### Content
Update the following sections in `index.html`:
- Personal information in the hero section
- About me text and statistics
- Skills and percentages
- Services offered
- Portfolio projects
- Testimonials
- Pricing packages
- Contact information

## 🚀 Deployment

### Option 1: Netlify (Recommended)

1. **Drag & Drop Method**:
   - Go to [Netlify](https://netlify.com)
   - Drag the entire project folder to the deploy area
   - Your site will be live instantly!

2. **Git Integration**:
   - Push your code to GitHub
   - Connect your GitHub repo to Netlify
   - Enable auto-deploy on push

### Option 2: GitHub Pages

1. Push your code to a GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Option 3: Vercel

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Deploy with one click

### Option 4: Traditional Web Hosting

Upload all files to your web hosting provider's public folder (usually `public_html` or `www`).

## 📁 File Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── README.md           # This file
├── netlify.toml        # Netlify configuration
└── .gitignore          # Git ignore file
```

## 🔧 Local Development

1. Clone or download the repository
2. Open `index.html` in your browser
3. For live reloading, use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

## ✨ Features in Detail

### Interactive Elements
- **3D Minecraft Cube**: Continuously rotating with CSS 3D transforms
- **Particle System**: Floating particles in the hero section
- **Smooth Scrolling**: Smooth navigation between sections
- **Skill Bars**: Animated progress bars that trigger on scroll
- **Portfolio Filter**: Filter projects by category
- **Testimonial Slider**: Auto-rotating testimonials with manual controls

### Performance Features
- **Throttled Scroll Events**: Optimized scroll performance
- **Intersection Observer**: Efficient scroll-based animations
- **CSS Animations**: Hardware-accelerated animations
- **Optimized Images**: Placeholder images for fast loading

### Accessibility
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Indicators**: Clear focus states for interactive elements
- **Alt Text**: Descriptive alt text for images

## 🎯 SEO Optimization

- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Fast loading times
- Mobile-friendly design

## 🐛 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 📞 Contact Information

Update the contact section with your actual information:
- Discord: `your_discord_username`
- Email: `your.email@gmail.com`
- YouTube: `YourChannelName`

## 🎮 Easter Eggs

The website includes a hidden Konami code easter egg! Try entering: ↑↑↓↓←→←→BA

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own use. If you make improvements, consider sharing them back with the community!

## 📈 Analytics

To add Google Analytics:
1. Get your GA4 tracking ID
2. Add the tracking code to the `<head>` section of `index.html`

## 🔒 Security

- No sensitive data is stored in the frontend
- Contact form uses client-side validation (implement server-side for production)
- All external resources loaded over HTTPS

---

**Made with ❤️ for the Minecraft community**
