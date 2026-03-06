"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import ContactText from '@/components/sections/contact/ContactText';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Sparkles, Heart, Compass, TrendingUp, Globe, Trophy, Clock, MessageSquare, Lightbulb, Zap, Shield, Smartphone, ShoppingCart, Package, Users, BarChart3, Target, Palette, BookOpen, MessageCircle, Settings, AlertCircle, Phone, Facebook, Linkedin, Twitter, Mail } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Elevate Digital"
          navItems={[
            { name: "About", id: "about" },
            { name: "Process", id: "features" },
            { name: "Impact", id: "metrics" },
            { name: "Testimonials", id: "testimonials" },
          ]}
          button={{ text: "Start Your Journey", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Build Your Divine Digital Presence"
          description="At Elevate Digital Solutions, we believe that your online presence should reflect your faith-driven values and inspire your audience. We create modern, responsive, and visually stunning websites that help individuals and businesses shine in the digital realm."
          background={{ variant: "plain" }}
          kpis={[
            { value: "500+", label: "Websites Created" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "10+", label: "Years of Excellence" },
          ]}
          enableKpiAnimation={true}
          tag="Faith-Driven Digital Design"
          tagIcon={Sparkles}
          buttons={[
            { text: "Start Your Project", href: "#contact" },
            { text: "View Our Work", href: "#features" },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-modern-inspiring-web-design-dashboard--1772830951546-90eac6cc.png?_wi=1"
          imageAlt="Modern web design dashboard"
          mediaAnimation="slide-up"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="Our Mission"
          tagIcon={Heart}
          tagAnimation="slide-up"
          title="We elevate your brand through faith-inspired, innovative digital solutions that create meaningful connections with your audience and drive purposeful growth."
          buttons={[
            { text: "Learn Our Story", href: "#features" },
            { text: "Schedule Consultation", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNineteen
          title="Our Design Process"
          description="From vision to reality, we guide you through every step of creating a website that glorifies your purpose and captivates your audience."
          tag="Our Approach"
          tagIcon={Compass}
          tagAnimation="slide-up"
          features={[
            {
              id: 1,
              tag: "Discovery",              title: "Understand Your Vision",              subtitle: "We listen to your faith, your goals, and your dreams.",              description: "We begin by deeply understanding your brand, your values, and your spiritual mission. Through thoughtful conversations and research, we discover what makes your story unique and how to translate that into a compelling digital experience.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-professional-team-collaboration-image--1772830951442-23f641c2.png?_wi=1",              imageAlt: "Discovery and planning phase"},
            {
              id: 2,
              tag: "Strategy",              title: "Create Strategic Direction",              subtitle: "Purpose-driven planning for digital success.",              description: "With your vision clear, we develop a comprehensive strategy that encompasses design aesthetics, user experience, and conversion optimization. Every decision is guided by your faith-driven values and business objectives.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-visual-representation-of-strategic-web-1772830952364-e43f4473.png",              imageAlt: "Strategic planning and wireframing"},
            {
              id: 3,
              tag: "Design",              title: "Craft Beautiful Interfaces",              subtitle: "Where faith meets form and function.",              description: "Our design team creates stunning, responsive interfaces that captivate visitors and guide them toward meaningful action. We blend spiritual aesthetics with modern design principles to create something truly exceptional.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-beautiful-web-design-interface-being-c-1772830952593-c9ec53dc.png?_wi=1",              imageAlt: "Design creation and visual development"},
            {
              id: 4,
              tag: "Development",              title: "Build with Excellence",              subtitle: "Technical perfection with spiritual purpose.",              description: "Our developers bring designs to life with clean, efficient code. We build fast, secure, responsive websites that work beautifully on every device and search engine, ensuring your message reaches everyone.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-developer-coding-a-responsive-website--1772830951247-ce221768.png?_wi=1",              imageAlt: "Development and technical implementation"},
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="Our Impact"
          description="Measurable results that demonstrate our commitment to excellence and your success."
          tag="Results That Matter"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          metrics={[
            { id: "1", value: "500", title: "Websites", description: "Beautiful digital presences created", icon: Globe },
            { id: "2", value: "98", title: "Satisfaction", description: "Percent client satisfaction rate", icon: Heart },
            { id: "3", value: "150", title: "Awards", description: "Design and development recognition", icon: Trophy },
            { id: "4", value: "10", title: "Years", description: "Of digital excellence and growth", icon: Clock },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Clients Say"
          description="Real stories from businesses and individuals we've had the privilege to serve."
          tag="Testimonials"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson, CEO of Grace Marketing",              date: "Date: 28 October 2024",              title: "Transformed Our Digital Presence",              quote: "Elevate Digital didn't just build us a website—they built a digital home that reflects our faith and values. The team's understanding of our mission was remarkable, and the final product exceeded every expectation. Our online engagement has grown by 300% since launch.",              tag: "Small Business",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-satisfied-bus-1772830950491-8bd3129b.png",              avatarAlt: "Sarah Johnson",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-satisfied-bus-1772830950491-8bd3129b.png?_wi=1",              imageAlt: "Grace Marketing success"},
            {
              id: "2",              name: "Michael Chen, Founder of Abundant Life Ministries",              date: "Date: 15 November 2024",              title: "Exceptional Design and Service",              quote: "We needed a website that could handle our growing community and communicate our spiritual message effectively. The Elevate Digital team delivered an elegant, responsive solution that our members love. Their attention to detail and faith-driven approach was exactly what we needed.",              tag: "Ministry",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-creative-dire-1772830952333-52bfd616.png",              avatarAlt: "Michael Chen",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-creative-dire-1772830952333-52bfd616.png?_wi=1",              imageAlt: "Abundant Life Ministries impact"},
            {
              id: "3",              name: "Emily Rodriguez, Director of Purpose Agency",              date: "Date: 5 December 2024",              title: "Partnership Beyond Expectations",              quote: "Working with Elevate Digital has been a true blessing. They treated our project like it was their own mission, and their creative solutions helped us stand out in a crowded market. Their spiritual foundation combined with technical excellence creates something truly special.",              tag: "Creative Agency",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-business-exec-1772830950718-ce51b6c0.png",              avatarAlt: "Emily Rodriguez",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-business-exec-1772830950718-ce51b6c0.png",              imageAlt: "Purpose Agency growth"},
            {
              id: "4",              name: "David Kim, Founder of Hope Education",              date: "Date: 20 December 2024",              title: "Life-Changing Digital Solutions",              quote: "The website Elevate Digital created has become central to our mission of spreading educational opportunity. Their understanding of our values and technical expertise made them the perfect partner. We've seen measurable growth in student enrollment and community impact.",              tag: "Education",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-marketing-man-1772830952216-dde5c7cb.png",              avatarAlt: "David Kim",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-marketing-man-1772830952216-dde5c7cb.png",              imageAlt: "Hope Education success"},
            {
              id: "5",              name: "Jessica Williams, Owner of Faithful Commerce",              date: "Date: 10 January 2025",              title: "Exceptional Value and Quality",              quote: "From initial consultation to post-launch support, Elevate Digital demonstrated unwavering commitment to our success. Their faith-based approach to business and technical mastery created a website that truly represents who we are. Highly recommended!",              tag: "E-commerce",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-satisfied-bus-1772830950491-8bd3129b.png",              avatarAlt: "Jessica Williams",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-satisfied-bus-1772830950491-8bd3129b.png?_wi=2",              imageAlt: "Faithful Commerce transformation"},
            {
              id: "6",              name: "Thomas Martinez, Executive Director of Community Impact",              date: "Date: 25 January 2025",              title: "Digital Excellence with Purpose",              quote: "Elevate Digital understood our mission immediately and translated it into a powerful digital presence. The website has become an essential tool for connecting with donors, volunteers, and the community we serve. Their work speaks to both heart and mind.",              tag: "Non-Profit",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-creative-dire-1772830952333-52bfd616.png",              avatarAlt: "Thomas Martinez",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/professional-portrait-of-a-creative-dire-1772830952333-52bfd616.png?_wi=2",              imageAlt: "Community Impact outreach"},
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="workflow" data-section="workflow">
        <FeatureCardTen
          title="Our Services"
          description="Comprehensive digital solutions designed to serve your unique needs and faith-driven goals."
          tag="What We Offer"
          tagIcon={Lightbulb}
          tagAnimation="slide-up"
          features={[
            {
              id: "1",              title: "Web Design & Development",              description: "From concept to launch, we create beautiful, responsive websites that work flawlessly across all devices and platforms. Every design decision reflects your brand's spiritual values and business objectives.",              media: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-beautiful-web-design-interface-being-c-1772830952593-c9ec53dc.png?_wi=2" },
              items: [
                { icon: Zap, text: "Lightning-fast performance" },
                { icon: Shield, text: "Enterprise-grade security" },
                { icon: Smartphone, text: "Fully responsive design" },
              ],
              reverse: false,
            },
            {
              id: "2",              title: "E-Commerce Solutions",              description: "Build a thriving online store with seamless payment processing, inventory management, and customer relationship tools. We create commerce experiences that convert visitors into loyal customers.",              media: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-developer-coding-a-responsive-website--1772830951247-ce221768.png?_wi=2" },
              items: [
                { icon: ShoppingCart, text: "Integrated payment systems" },
                { icon: Package, text: "Inventory management" },
                { icon: Users, text: "Customer analytics" },
              ],
              reverse: true,
            },
            {
              id: "3",              title: "SEO & Digital Marketing",              description: "Ensure your message reaches those searching for what you offer. We optimize for search engines and create marketing strategies that drive qualified traffic to your site.",              media: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-modern-inspiring-web-design-dashboard--1772830951546-90eac6cc.png?_wi=2" },
              items: [
                { icon: TrendingUp, text: "SEO optimization" },
                { icon: BarChart3, text: "Analytics tracking" },
                { icon: Target, text: "Conversion optimization" },
              ],
              reverse: false,
            },
            {
              id: "4",              title: "Brand Strategy",              description: "We help you define and communicate your unique value proposition. From logo design to brand guidelines, we ensure consistency across all digital touchpoints.",              media: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/a-professional-team-collaboration-image--1772830951442-23f641c2.png?_wi=2" },
              items: [
                { icon: Palette, text: "Visual identity design" },
                { icon: BookOpen, text: "Brand guidelines" },
                { icon: MessageCircle, text: "Brand messaging" },
              ],
              reverse: true,
            },
            {
              id: "5",              title: "Ongoing Support & Maintenance",              description: "Your website requires ongoing care to stay secure, fast, and effective. We provide comprehensive maintenance and support packages tailored to your needs.",              media: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AaVrLm37Xhvm1zvxMOfwLNQtMF/an-inspiring-image-of-digital-transforma-1772830950633-ccc0edfb.png" },
              items: [
                { icon: Settings, text: "Regular updates" },
                { icon: AlertCircle, text: "Security monitoring" },
                { icon: Phone, text: "24/7 support" },
              ],
              reverse: false,
            },
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to elevate your digital presence? Let's work together to create a website that reflects your faith, inspires your audience, and drives meaningful growth. Contact us today to begin your journey."
          animationType="entrance-slide"
          buttons={[
            { text: "Schedule Your Free Consultation", href: "https://calendly.com/elevate-digital" },
            { text: "Email Us Today", href: "mailto:hello@elevatedigital.solutions" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Elevate Digital"
          copyrightText="© 2025 Elevate Digital Solutions. All rights reserved. Built with faith and excellence."
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com/elevatedigitalsolutions", ariaLabel: "Facebook" },
            { icon: Linkedin, href: "https://linkedin.com/company/elevate-digital-solutions", ariaLabel: "LinkedIn" },
            { icon: Twitter, href: "https://twitter.com/elevatedigital", ariaLabel: "Twitter" },
            { icon: Mail, href: "mailto:hello@elevatedigital.solutions", ariaLabel: "Email" },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
