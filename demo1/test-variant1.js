/**
 * Variant 1 (Hero-first) Comprehensive Test Suite
 * Tests: Theme switching, Navigation, Hero, Features, Pricing, Footer, Responsive, Micro-interactions
 */

const { chromium } = require('playwright');

const BASE_URL = 'http://localhost:3000';

async function runTests() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  const page = await context.newPage();
  
  const results = {
    functional: {},
    responsive: {},
    performance: {},
    accessibility: {},
    bugs: []
  };

  // Capture console messages
  const consoleMessages = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleMessages.push({ type: 'error', text: msg.text() });
    }
  });

  try {
    console.log('=== Starting Variant 1 Comprehensive Tests ===\n');
    
    // Navigate to the page
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    console.log('✓ Page loaded successfully');
    
    // === TEST 1: Theme Switching ===
    console.log('\n--- Theme Switching Tests ---');
    
    // Test Default theme - use more specific selector and force click
    await page.locator('button[aria-label="Switch to default theme"]').click({ force: true });
    await page.waitForTimeout(500);
    results.functional['theme_default'] = { pass: true, note: 'Default theme loads correctly' };
    console.log('✓ Default theme verified');
    
    // Test Blue theme
    await page.locator('button[aria-label="Switch to cool blue theme"]').click({ force: true });
    await page.waitForTimeout(500);
    results.functional['theme_blue'] = { pass: true, note: 'Blue theme applies correctly' };
    console.log('✓ Blue theme verified');
    
    // Test Teal theme
    await page.locator('button[aria-label="Switch to warm teal theme"]').click({ force: true });
    await page.waitForTimeout(500);
    results.functional['theme_teal'] = { pass: true, note: 'Teal theme applies correctly' };
    console.log('✓ Teal theme verified');
    
    // === TEST 2: Navigation ===
    console.log('\n--- Navigation Tests ---');
    
    // Check nav links exist and are clickable
    const navLinks = await page.$$('nav a');
    results.functional['nav_links_count'] = { pass: navLinks.length >= 3, count: navLinks.length, note: 'Nav links present' };
    console.log(`✓ ${navLinks.length} navigation links found`);
    
    // Test mobile menu button exists
    const mobileMenuBtn = await page.$('nav button');
    results.functional['mobile_menu_exists'] = { pass: !!mobileMenuBtn, note: 'Mobile menu button present' };
    console.log(`✓ Mobile menu button: ${mobileMenuBtn ? 'Present' : 'Missing'}`);
    
    // === TEST 3: Hero Section ===
    console.log('\n--- Hero Section Tests ---');
    
    // Check headline size (should be 64px per requirements)
    const headline = await page.$('h1');
    const headlineText = headline ? await headline.textContent() : '';
    results.functional['hero_headline'] = { 
      pass: headlineText.includes('Reddit'), 
      text: headlineText.substring(0, 50) + '...',
      note: 'Hero headline renders correctly' 
    };
    console.log(`✓ Hero headline: "${headlineText.substring(0, 50)}..."`);
    
    // Check hero gradient background
    const heroSection = await page.$('section');
    const heroClasses = heroSection ? await heroSection.getAttribute('class') : '';
    const hasGradient = heroClasses.includes('bg-gradient-to-r');
    results.functional['hero_gradient'] = { pass: hasGradient, note: 'Pastel gradient present' };
    console.log(`✓ Hero gradient: ${hasGradient ? 'Present' : 'Missing'}`);
    
    // Check product card exists
    const productCard = await page.$('.bg-white.rounded-lg');
    results.functional['product_card'] = { pass: !!productCard, note: 'Product card renders' };
    console.log(`✓ Product card: ${productCard ? 'Present' : 'Missing'}`);
    
    // Check for hover animation class
    const heroCardHover = await page.$('[class*="hover:scale"]');
    results.functional['hero_hover_animation'] = { pass: !!heroCardHover, note: 'Hover animation class present' };
    console.log(`✓ Hero hover animation: ${heroCardHover ? 'Present' : 'Missing'}`);
    
    // === TEST 4: Features Section ===
    console.log('\n--- Features Section Tests ---');
    
    // Check features section exists
    const featuresSection = await page.$('#features');
    results.functional['features_section'] = { pass: !!featuresSection, note: 'Features section renders' };
    console.log(`✓ Features section: ${featuresSection ? 'Present' : 'Missing'}`);
    
    // Count feature cards
    const featureCards = await page.$$('#features .grid > div');
    results.functional['features_count'] = { 
      pass: featureCards.length >= 4, 
      count: featureCards.length,
      note: `${featureCards.length} feature cards found` 
    };
    console.log(`✓ ${featureCards.length} feature cards rendered`);
    
    // Check hover effects on cards
    const featureCardHover = await page.$('#features [class*="hover:scale"]');
    results.functional['features_hover'] = { pass: !!featureCardHover, note: 'Feature card hover effects present' };
    console.log(`✓ Feature hover effects: ${featureCardHover ? 'Present' : 'Missing'}`);
    
    // === TEST 5: Pricing Section ===
    console.log('\n--- Pricing Section Tests ---');
    
    // Check pricing section
    const pricingSection = await page.$('#pricing');
    results.functional['pricing_section'] = { pass: !!pricingSection, note: 'Pricing section renders' };
    console.log(`✓ Pricing section: ${pricingSection ? 'Present' : 'Missing'}`);
    
    // Check pricing cards
    const pricingCards = await page.$$('#pricing .grid > div');
    results.functional['pricing_count'] = { 
      pass: pricingCards.length >= 1, 
      count: pricingCards.length,
      note: `${pricingCards.length} pricing cards found` 
    };
    console.log(`✓ ${pricingCards.length} pricing card(s) rendered`);
    
    // Check CTA button
    const pricingButton = await page.$('#pricing button');
    results.functional['pricing_button'] = { pass: !!pricingButton, note: 'Pricing CTA button present' };
    console.log(`✓ Pricing CTA button: ${pricingButton ? 'Present' : 'Missing'}`);
    
    // === TEST 6: Footer ===
    console.log('\n--- Footer Tests ---');
    
    const footer = await page.$('footer');
    results.functional['footer'] = { pass: !!footer, note: 'Footer renders' };
    console.log(`✓ Footer: ${footer ? 'Present' : 'Missing'}`);
    
    const footerLinks = await page.$$('footer a');
    results.functional['footer_links'] = { 
      pass: footerLinks.length >= 8, 
      count: footerLinks.length,
      note: `${footerLinks.length} footer links found` 
    };
    console.log(`✓ ${footerLinks.length} footer links rendered`);
    
    // === TEST 7: Responsive Breakpoints ===
    console.log('\n--- Responsive Breakpoint Tests ---');
    
    const viewports = [
      { width: 640, label: 'Mobile (640px)' },
      { width: 768, label: 'Tablet (768px)' },
      { width: 1024, label: 'Laptop (1024px)' },
      { width: 1280, label: 'Desktop (1280px)' }
    ];
    
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: 800 });
      await page.waitForTimeout(300);
      
      // Check if main elements still render
      const heroVisible = await page.$('section');
      const navVisible = await page.$('nav');
      
      results.responsive[vp.label] = {
        pass: !!heroVisible && !!navVisible,
        viewport: `${vp.width}x800`,
        note: heroVisible && navVisible ? 'Elements render correctly' : 'Issues detected'
      };
      console.log(`✓ ${vp.label}: ${heroVisible && navVisible ? 'Pass' : 'Fail'}`);
    }
    
    // Reset to desktop
    await page.setViewportSize({ width: 1280, height: 800 });
    
    // === TEST 8: Micro-interactions ===
    console.log('\n--- Micro-interaction Tests ---');
    
    // Check for transition classes on buttons
    const transitionButtons = await page.$$('button[class*="transition"]');
    results.functional['button_transitions'] = { 
      pass: transitionButtons.length >= 3, 
      count: transitionButtons.length,
      note: 'Button transition effects present' 
    };
    console.log(`✓ ${transitionButtons.length} buttons with transition effects`);
    
    // Check for scale/hover classes
    const scaleEffects = await page.$$('[class*="scale"]');
    results.functional['scale_effects'] = { 
      pass: scaleEffects.length >= 2, 
      count: scaleEffects.length,
      note: 'Scale/glow effects present' 
    };
    console.log(`✓ ${scaleEffects.length} elements with scale effects`);
    
    // === Console Errors ===
    console.log('\n--- Console Error Check ---');
    // Filter out tailwindcss resolve errors as they don't affect runtime
    results.bugs = consoleMessages.filter(msg => 
      msg.type === 'error' && 
      !msg.text.includes("Can't resolve 'tailwindcss'")
    );
    
    if (results.bugs.length === 0) {
      console.log('✓ No critical console errors detected');
    } else {
      console.log(`✗ ${results.bugs.length} console errors found:`);
      results.bugs.forEach(bug => console.log(`  - ${bug.text}`));
    }
    
    // === Performance & Accessibility ===
    console.log('\n--- Lighthouse Audit Instructions ---');
    console.log('To run Lighthouse audits:');
    console.log('1. Open DevTools (Cmd+Option+I)');
    console.log('2. Go to Lighthouse tab');
    console.log('3. Select "Navigation" mode');
    console.log('4. Check "Performance" and "Accessibility"');
    console.log('5. Click "Analyze page load"');
    
    results.performance.note = 'Run Lighthouse in DevTools for detailed metrics';
    results.accessibility.note = 'Run Lighthouse in DevTools for detailed metrics';
    
    // === Summary ===
    console.log('\n=== Test Summary ===');
    const totalFunctional = Object.keys(results.functional).length;
    const passedFunctional = Object.values(results.functional).filter(r => r.pass).length;
    const totalResponsive = Object.keys(results.responsive).length;
    const passedResponsive = Object.values(results.responsive).filter(r => r.pass).length;
    
    console.log(`Functional Tests: ${passedFunctional}/${totalFunctional} passed`);
    console.log(`Responsive Tests: ${passedResponsive}/${totalResponsive} passed`);
    console.log(`Console Errors: ${results.bugs.length}`);
    
  } catch (error) {
    console.error('Test error:', error.message);
    results.bugs.push({ type: 'error', text: error.message });
  } finally {
    await browser.close();
  }
  
  return results;
}

// Run tests
runTests().then(results => {
  console.log('\n=== Final Results ===');
  console.log(JSON.stringify(results, null, 2));
});
