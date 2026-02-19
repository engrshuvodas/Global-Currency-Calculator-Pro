# 🌍 Global Currency Calculator Pro

A modern, responsive web application for real-time currency conversion with live exchange rates. Convert between 15+ major currencies with an intuitive interface and quick conversion features.

![Global Currency Calculator Pro](https://img.shields.io/badge/Version-1.0.0-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## ✨ Features

- **💱 Real-time Currency Conversion**: Get live exchange rates from reliable APIs
- **🔄 Dual Mode Support**: Switch between live rates and custom exchange rates
- **🌐 Multi-Currency Support**: Convert between 15+ major world currencies
- **🎨 Modern UI/UX**: Glass-morphism design with smooth animations
- **📱 Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **⚡ Quick Conversions**: Pre-set common conversion amounts for instant results
- **🏳️ Country Flags**: Visual currency identification with flag icons
- **🔄 Currency Swap**: Instantly swap source and target currencies
- **📊 Exchange Rate Display**: Shows current rate and last update time
- **🌙 Dark Mode Support**: Easy on the eyes during night usage

## 🚀 Live Demo

[🔗 View Live Demo](https://engrshuvodas.github.io/Global-Currency-Calculator-Pro/)

## 📸 Screenshots

### Main Interface
- Clean and intuitive currency converter interface
- Real-time exchange rate display
- Quick conversion shortcuts

### Mobile View
- Fully responsive design optimized for mobile devices
- Touch-friendly interface

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **APIs**: 
  - [ExchangeRate-API](https://www.exchangerate-api.com/) - Primary exchange rates
  - [Frankfurter API](https://frankfurter.app/) - Fallback exchange rates
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Google Fonts (Inter)
- **Flags**: FlagCDN for country flag images

## 📋 Supported Currencies

| Currency | Code | Country |
|----------|------|---------|
| US Dollar | USD | United States |
| Euro | EUR | European Union |
| British Pound | GBP | United Kingdom |
| Indian Rupee | INR | India |
| Bangladeshi Taka | BDT | Bangladesh |
| UAE Dirham | AED | United Arab Emirates |
| Saudi Riyal | SAR | Saudi Arabia |
| Pakistani Rupee | PKR | Pakistan |
| Canadian Dollar | CAD | Canada |
| Australian Dollar | AUD | Australia |
| Singapore Dollar | SGD | Singapore |
| Malaysian Ringgit | MYR | Malaysia |
| Japanese Yen | JPY | Japan |
| Chinese Yuan | CNY | China |

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for live exchange rates

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/engrshuvodas/Global-Currency-Calculator-Pro.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd Global-Currency-Calculator-Pro
   ```

3. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local server for better development experience:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

4. **Access the application**
   - Open `http://localhost:8000` in your browser

## 🎯 Usage

### Basic Currency Conversion
1. Enter the amount you want to convert
2. Select the source currency (From)
3. Select the target currency (To)
4. Click "Convert Currency" to see the result

### Advanced Features
- **Swap Currencies**: Click the arrow icon to quickly swap source and target currencies
- **Custom Exchange Rate**: Toggle to "Custom Rate" mode to use your own exchange rate
- **Quick Conversions**: Use the pre-set amounts (10, 50, 100, 500, 1000) for instant conversions
- **Live Rate Updates**: Exchange rates are fetched in real-time from reliable APIs

## 🏗️ Project Structure

```
Global-Currency-Calculator-Pro/
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── script.js           # Main application logic
├── README.md           # Project documentation
├── LICENSE             # MIT License
├── .gitattributes      # Git configuration
└── promt.txt           # Development notes
```

## 🔧 API Integration

The application uses two APIs for reliability:

1. **ExchangeRate-API** (Primary)
   - Comprehensive currency support
   - Real-time rates
   - Rate limits: 2,000 requests/month (free tier)

2. **Frankfurter API** (Fallback)
   - Historical data available
   - No API key required
   - Limited currency support

## 🎨 Design Features

- **Glass-morphism UI**: Modern frosted glass effect
- **Smooth Animations**: CSS transitions and hover effects
- **Responsive Grid Layout**: Adapts to all screen sizes
- **Color-coded Elements**: Visual hierarchy and user guidance
- **Accessibility**: Semantic HTML and ARIA labels

## 🌐 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✅ Full Support |
| Firefox | 88+ | ✅ Full Support |
| Safari | 14+ | ✅ Full Support |
| Edge | 90+ | ✅ Full Support |

## 📱 Mobile Compatibility

- **Touch Optimized**: Large tap targets and touch-friendly controls
- **Responsive Design**: Adapts to all screen sizes
- **Performance**: Optimized for mobile networks
- **PWA Ready**: Can be installed as a web app

## 🔒 Security & Privacy

- **No Data Collection**: All conversions happen client-side
- **No Registration Required**: Use immediately without signup
- **Secure API Calls**: HTTPS connections only
- **No Personal Data Storage**: Your financial data stays private

## 🚀 Performance

- **Lightweight**: < 50KB total application size
- **Fast Loading**: Optimized assets and minimal dependencies
- **Efficient Caching**: Smart API response caching
- **Smooth Animations**: 60fps CSS animations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Follow the existing code style
2. Add comments for complex logic
3. Test on multiple browsers
4. Ensure mobile responsiveness
5. Update documentation as needed

## 📝 Future Enhancements

- [ ] Cryptocurrency support
- [ ] Historical rate charts
- [ ] Currency calculator with multiple conversions
- [ ] Offline mode with cached rates
- [ ] Dark/Light theme toggle
- [ ] Currency news and market analysis
- [ ] API key support for premium rate providers
- [ ] Export conversion history
- [ ] Widget for embedding in other sites

## 🐛 Troubleshooting

### Common Issues

**Q: Exchange rates not updating?**
A: Check your internet connection and try refreshing the page. The app automatically falls back to the backup API if needed.

**Q: Some currencies show "Rate not available"?**
A: Certain currencies may not be supported by the fallback API. Try using the primary API or check currency availability.

**Q: App not working on mobile?**
A: Ensure you're using a modern browser. Try clearing cache and reloading the page.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [ExchangeRate-API](https://www.exchangerate-api.com/) for providing reliable exchange rates
- [Frankfurter API](https://frankfurter.app/) for the excellent fallback service
- [Font Awesome](https://fontawesome.com/) for beautiful icons
- [FlagCDN](https://flagcdn.com/) for country flag images
- [Google Fonts](https://fonts.google.com/) for the Inter font family

## 📊 Stats

- **Lines of Code**: ~300 lines of JavaScript
- **CSS Properties**: 200+ custom styles
- **API Calls**: Optimized for minimal requests
- **Load Time**: < 2 seconds on 3G networks

---

## 👤 Author

**Engr. Shuvo Das**

A passionate full-stack developer specializing in modern web technologies and creating user-friendly applications.

- 💬 **WhatsApp**: [Chat Now](https://wa.me/+8801765245872)
- 💼 **LinkedIn**: [Profile](https://www.linkedin.com/in/engrshuvoda/)
- 📺 **YouTube**: [Channel](https://www.youtube.com/channel/UCEJ0R871tF2PLT27q9azYWg)
- 💻 **GitHub**: [Repositories](https://github.com/engrshuvodas)
- 🎯 **Fiverr**: [Hire Me](https://www.fiverr.com/shuvo_das74886)
- 🌐 **Portfolio**: [About Me](https://engrshuvodas.github.io/me/)
- 📧 **Email**: [engrshuvoda@gmail.com](mailto:engrshuvoda@gmail.com)
- 🐦 **X (Twitter)**: [@engrshuvodas](https://x.com/engrshuvodas)
- 👥 **Facebook**: [Engr Shuvo](https://www.facebook.com/engr.shuvo74886/)

---

⭐ **If you find this project helpful, please give it a star on GitHub!**

🚀 **Feel free to fork, modify, and use this project for your own needs.**

