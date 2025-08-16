# Calorie Calculator - Static HTML Version

A comprehensive calorie calculator web application that replicates Calculator.net's health and fitness calculators. Features BMR calculations, BMI assessments, and energy unit conversions with support for both US and metric measurement systems.

## 🚀 Live Demo

Visit the live application: [Your GitHub Pages URL]

## ✨ Features

### Calorie Calculator
- **Multiple BMR Formulas**: Mifflin-St Jeor, Harris-Benedict, and Katch-McArdle equations
- **Activity Level Support**: From sedentary to extra active lifestyles
- **Weight Management Goals**: Automatic calculation of calories for weight loss, maintenance, and gain
- **Dual Unit Systems**: Seamless switching between US (feet/inches, pounds) and Metric (cm, kg) units

### BMI Calculator
- **Comprehensive BMI Analysis**: BMI, BMI Prime, and Ponderal Index calculations
- **WHO Classifications**: Underweight, Normal, Overweight, and Obesity categories
- **Healthy Weight Range**: Personalized weight recommendations based on BMI 18.5-25
- **Visual Feedback**: Color-coded results and category highlighting

### Energy Unit Converter
- **Multiple Units**: Calories, kilocalories, joules, kilojoules, watt-hours, kilowatt-hours, and BTU
- **Real-time Conversion**: Instant updates as you type
- **Nutritional Context**: Perfect for diet and fitness tracking

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Framework**: Bootstrap 5.3.0 for responsive design
- **Icons**: Font Awesome 6.0.0
- **Hosting**: GitHub Pages compatible (static files only)

## 📁 File Structure

```
├── index.html              # Main calculator page
├── contact.html            # Contact information
├── privacy.html            # Privacy policy
├── disclaimer.html         # Medical disclaimer
├── terms.html             # Terms and conditions
├── static/
│   ├── css/
│   │   └── style.css      # Custom styling
│   └── js/
│       └── calculator.js   # Calculator logic
└── README.md              # This file
```

## 🚀 GitHub Pages Deployment

### Option 1: Fork This Repository
1. Fork this repository to your GitHub account
2. Go to your fork's Settings > Pages
3. Select "Deploy from a branch" 
4. Choose "main" branch and "/ (root)" folder
5. Your site will be available at `https://yourusername.github.io/repository-name`

### Option 2: Upload Files
1. Create a new repository on GitHub
2. Upload all files from this project
3. Enable GitHub Pages in repository settings
4. Your calculator will be live!

### Option 3: Use GitHub Desktop
1. Clone this repository using GitHub Desktop
2. Make any customizations you want
3. Push changes to your GitHub repository
4. Enable GitHub Pages in settings

## 📋 Installation for Local Development

1. **Download the files**:
   ```bash
   git clone https://github.com/yourusername/calorie-calculator.git
   cd calorie-calculator
   ```

2. **Open in browser**:
   - Simply open `index.html` in any modern web browser
   - Or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   
   # Node.js
   npx serve .
   ```

3. **View the application**:
   - Direct file: `file:///path/to/index.html`
   - Local server: `http://localhost:8000`

## 🔧 Customization

### Contact Information
Edit `contact.html` to update:
- Developer name and email
- Support information
- Response times

### Styling
Modify `static/css/style.css` to customize:
- Color scheme (CSS variables at the top)
- Typography
- Layout spacing
- Component styling

### Calculator Logic
Update `static/js/calculator.js` to modify:
- BMR formulas
- Activity multipliers
- Unit conversion factors
- Validation rules

## 📊 Calculation Formulas

### BMR (Basal Metabolic Rate)

**Mifflin-St Jeor Equation (Recommended)**
- Men: BMR = 10W + 6.25H - 5A + 5
- Women: BMR = 10W + 6.25H - 5A - 161

**Harris-Benedict Equation**
- Men: BMR = 13.397W + 4.799H - 5.677A + 88.362
- Women: BMR = 9.247W + 3.098H - 4.330A + 447.593

**Katch-McArdle Formula**
- BMR = 370 + 21.6(1 - F)W

Where: W = weight (kg), H = height (cm), A = age (years), F = body fat (%)

### Activity Multipliers
- Sedentary (little/no exercise): 1.2
- Light (exercise 1-3 times/week): 1.375
- Moderate (exercise 4-5 times/week): 1.55
- Active (daily exercise): 1.725
- Very Active (intense exercise 6-7 times/week): 1.9
- Extra Active (very intense exercise daily): 2.05

## ⚠️ Important Disclaimers

- **Not Medical Advice**: This calculator provides estimates for educational purposes only
- **Consult Healthcare Providers**: Always consult with healthcare professionals before making significant dietary or exercise changes
- **Individual Variation**: Metabolic rates vary significantly between individuals
- **Formula Limitations**: Results are estimates based on population averages

## 📞 Support

**Developer**: Ashrafuzzaman
**Email**: ashrafuzzamanpartho@gmail.com
**Response Time**: 24-48 hours during business days

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Maintain the existing code style
2. Test all calculations for accuracy
3. Ensure responsive design works on all devices
4. Update documentation for any new features

## 🔗 Links

- [Calculator.net](https://www.calculator.net/calorie-calculator.html) - Original inspiration
- [BMI Information](https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight) - WHO BMI guidelines
- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/) - UI framework
- [Font Awesome Icons](https://fontawesome.com/) - Icon library

---

**Made with ❤️ for health and fitness enthusiasts**